import { CANVAS_HEIGHT, CANVAS_WIDTH, ERASER_COLOR } from '../model/drawing-options';
import type { DrawOperation, FillOperation, StrokeOperation } from '../model/types';

const SCALE = 2;

export const BUFFER_WIDTH = CANVAS_WIDTH * SCALE;
export const BUFFER_HEIGHT = CANVAS_HEIGHT * SCALE;

export interface DirtyRect {
	x: number;
	y: number;
	width: number;
	height: number;
}

type Rgb = [number, number, number];

const halfWidthsCache = new Map<number, Int32Array>();

function getHalfWidths(radius: number): Int32Array {
	const cached = halfWidthsCache.get(radius);

	if (cached) {
		return cached;
	}

	const halfWidths = new Int32Array(radius * 2 + 1);

	for (let dy = -radius; dy <= radius; dy += 1) {
		let halfWidth = 0;

		while ((halfWidth + 1) * (halfWidth + 1) + dy * dy <= radius * radius) {
			halfWidth += 1;
		}

		halfWidths[dy + radius] = halfWidth;
	}

	halfWidthsCache.set(radius, halfWidths);

	return halfWidths;
}

function parseColor(hex: string): Rgb {
	return [
		Number.parseInt(hex.slice(1, 3), 16),
		Number.parseInt(hex.slice(3, 5), 16),
		Number.parseInt(hex.slice(5, 7), 16),
	];
}

function packColor([red, green, blue]: Rgb): number {
	return new Uint32Array(new Uint8ClampedArray([red, green, blue, 255]).buffer)[0];
}

export class PixelBuffer {
	readonly pixels = new Uint8ClampedArray(BUFFER_WIDTH * BUFFER_HEIGHT * 4).fill(255);

	private readonly words = new Uint32Array(this.pixels.buffer);

	private dirtyMinX = Infinity;

	private dirtyMinY = Infinity;

	private dirtyMaxX = -Infinity;

	private dirtyMaxY = -Infinity;

	clear() {
		this.pixels.fill(255);
		this.markDirty(0, 0, BUFFER_WIDTH - 1, BUFFER_HEIGHT - 1);
	}

	replay(operations: DrawOperation[]) {
		this.clear();
		operations.forEach((operation) => {
			if (operation.type === 'STROKE') {
				this.drawStroke(operation, 0);
			} else {
				this.drawFill(operation);
			}
		});
	}

	drawStroke(stroke: StrokeOperation, fromIndex: number) {
		const { points } = stroke;
		const radius = stroke.size;
		const color = packColor(parseColor(stroke.tool === 'ERASER' ? ERASER_COLOR : stroke.color));

		if (points.length === 0) {
			return;
		}

		if (fromIndex === 0) {
			const [x, y] = points[0];

			this.stampDisc(x * SCALE, y * SCALE, radius, color);
		}

		for (let index = Math.max(1, fromIndex); index < points.length; index += 1) {
			const [fromX, fromY] = points[index - 1];
			const [toX, toY] = points[index];

			this.drawLine(fromX * SCALE, fromY * SCALE, toX * SCALE, toY * SCALE, radius, color);
		}
	}

	drawFill(fill: FillOperation) {
		const seedX = Math.min(fill.point[0] * SCALE, BUFFER_WIDTH - 1);
		const seedY = Math.min(fill.point[1] * SCALE, BUFFER_HEIGHT - 1);
		const target = this.words[seedY * BUFFER_WIDTH + seedX];
		const color = packColor(parseColor(fill.color));

		if (target === color) {
			return;
		}

		const stack = [seedX, seedY];

		while (stack.length > 0) {
			const y = stack.pop() as number;
			const x = stack.pop() as number;
			const row = y * BUFFER_WIDTH;

			if (this.words[row + x] === target) {
				let left = x;
				let right = x;

				while (left > 0 && this.words[row + left - 1] === target) {
					left -= 1;
				}

				while (right < BUFFER_WIDTH - 1 && this.words[row + right + 1] === target) {
					right += 1;
				}

				this.words.fill(color, row + left, row + right + 1);
				this.markDirty(left, y, right, y);

				if (y > 0) {
					this.pushSpans(stack, left, right, y - 1, target);
				}

				if (y < BUFFER_HEIGHT - 1) {
					this.pushSpans(stack, left, right, y + 1, target);
				}
			}
		}
	}

	takeDirtyRect(): DirtyRect | null {
		if (this.dirtyMinX > this.dirtyMaxX) {
			return null;
		}

		const rect = {
			x: this.dirtyMinX,
			y: this.dirtyMinY,
			width: this.dirtyMaxX - this.dirtyMinX + 1,
			height: this.dirtyMaxY - this.dirtyMinY + 1,
		};

		this.dirtyMinX = Infinity;
		this.dirtyMinY = Infinity;
		this.dirtyMaxX = -Infinity;
		this.dirtyMaxY = -Infinity;

		return rect;
	}

	private pushSpans(stack: number[], left: number, right: number, y: number, target: number) {
		const row = y * BUFFER_WIDTH;
		let isInSpan = false;

		for (let x = left; x <= right; x += 1) {
			const matches = this.words[row + x] === target;

			if (matches && !isInSpan) {
				stack.push(x, y);
			}

			isInSpan = matches;
		}
	}

	private drawLine(
		fromX: number,
		fromY: number,
		toX: number,
		toY: number,
		radius: number,
		color: number,
	) {
		const deltaX = Math.abs(toX - fromX);
		const deltaY = -Math.abs(toY - fromY);
		const stepX = fromX < toX ? 1 : -1;
		const stepY = fromY < toY ? 1 : -1;
		let error = deltaX + deltaY;
		let x = fromX;
		let y = fromY;

		for (;;) {
			this.stampDisc(x, y, radius, color);

			if (x === toX && y === toY) {
				return;
			}

			const doubledError = 2 * error;

			if (doubledError >= deltaY) {
				error += deltaY;
				x += stepX;
			}

			if (doubledError <= deltaX) {
				error += deltaX;
				y += stepY;
			}
		}
	}

	private stampDisc(centerX: number, centerY: number, radius: number, color: number) {
		const halfWidths = getHalfWidths(radius);
		const top = Math.max(0, centerY - radius);
		const bottom = Math.min(BUFFER_HEIGHT - 1, centerY + radius);

		for (let y = top; y <= bottom; y += 1) {
			const halfWidth = halfWidths[y - centerY + radius];
			const left = Math.max(0, centerX - halfWidth);
			const right = Math.min(BUFFER_WIDTH - 1, centerX + halfWidth);

			if (left <= right) {
				this.words.fill(color, y * BUFFER_WIDTH + left, y * BUFFER_WIDTH + right + 1);
				this.markDirty(left, y, right, y);
			}
		}
	}

	private markDirty(left: number, top: number, right: number, bottom: number) {
		this.dirtyMinX = Math.min(this.dirtyMinX, left);
		this.dirtyMinY = Math.min(this.dirtyMinY, top);
		this.dirtyMaxX = Math.max(this.dirtyMaxX, right);
		this.dirtyMaxY = Math.max(this.dirtyMaxY, bottom);
	}
}
