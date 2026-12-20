import { DirtyRect, PixelBuffer } from '../lib/rasterizer';
import type { DrawOperation, DrawPoint, FillOperation, StrokeOperation } from './types';

type Listener = () => void;

const cloneOperation = (operation: DrawOperation): DrawOperation =>
	operation.type === 'STROKE'
		? { ...operation, points: operation.points.map(([x, y]): DrawPoint => [x, y]) }
		: { ...operation, point: [operation.point[0], operation.point[1]] };

export class DrawingBoard {
	private readonly buffer = new PixelBuffer();

	private operations: DrawOperation[] = [];

	private isStrokeOpen = false;

	private readonly listeners = new Set<Listener>();

	get pixels() {
		return this.buffer.pixels;
	}

	subscribe(listener: Listener): () => void {
		this.listeners.add(listener);

		return () => {
			this.listeners.delete(listener);
		};
	}

	takeDirtyRect(): DirtyRect | null {
		return this.buffer.takeDirtyRect();
	}

	reset(operations: DrawOperation[]) {
		this.operations = operations.map(cloneOperation);
		this.isStrokeOpen = this.operations.at(-1)?.type === 'STROKE';
		this.buffer.replay(this.operations);
		this.notify();
	}

	startStroke(stroke: StrokeOperation) {
		const copy = cloneOperation(stroke) as StrokeOperation;

		this.operations.push(copy);
		this.isStrokeOpen = true;
		this.buffer.drawStroke(copy, 0);
		this.notify();
	}

	addPoints(points: DrawPoint[]) {
		const stroke = this.operations.at(-1);

		if (!this.isStrokeOpen || stroke?.type !== 'STROKE' || points.length === 0) {
			return;
		}

		const fromIndex = stroke.points.length;

		stroke.points.push(...points.map(([x, y]): DrawPoint => [x, y]));
		this.buffer.drawStroke(stroke, fromIndex);
		this.notify();
	}

	endStroke() {
		this.isStrokeOpen = false;
	}

	fill(fill: FillOperation) {
		const copy = cloneOperation(fill) as FillOperation;

		this.isStrokeOpen = false;
		this.operations.push(copy);
		this.buffer.drawFill(copy);
		this.notify();
	}

	undo() {
		this.isStrokeOpen = false;

		if (this.operations.length === 0) {
			return;
		}

		this.operations.pop();
		this.buffer.replay(this.operations);
		this.notify();
	}

	clear() {
		this.isStrokeOpen = false;
		this.operations = [];
		this.buffer.clear();
		this.notify();
	}

	private notify() {
		this.listeners.forEach((listener) => listener());
	}
}

export const drawingBoard = new DrawingBoard();
