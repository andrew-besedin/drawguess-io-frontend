import { PointerEvent, useCallback, useEffect, useRef, useState } from 'react';
import {
	CANVAS_HEIGHT,
	CANVAS_WIDTH,
	DrawPoint,
	drawingBoard,
	ERASER_COLOR,
	MAX_POINTS_PER_EVENT,
	POINTS_BATCH_INTERVAL_MS,
} from '@/entities/room';
import { ApiResponse } from '@/shared/api';
import { ErrorMessages, getErrorMessage } from '@/shared/lib';
import { drawApi } from '../api/draw.api';
import type { ToolState } from '../model/draw-tools';

const DRAW_ERRORS: ErrorMessages = {
	DRAWING_LIMIT_REACHED: 'Достигнут лимит рисунка на этот ход.',
	TOO_MANY_REQUESTS: 'Слишком быстро — часть рисунка могла не отправиться.',
	NOT_DRAWER: 'Сейчас рисует другой игрок.',
	INVALID_DRAW_OPERATION: 'Сервер не принял действие с холстом.',
};

const IGNORED_ERRORS = new Set(['INVALID_ROOM_STATE']);

const clamp = (value: number, max: number) => Math.min(max, Math.max(0, value));

function toLogicalPoint(event: PointerEvent<HTMLCanvasElement>): DrawPoint {
	const rect = event.currentTarget.getBoundingClientRect();

	return [
		clamp(Math.round(((event.clientX - rect.left) / rect.width) * CANVAS_WIDTH), CANVAS_WIDTH),
		clamp(
			Math.round(((event.clientY - rect.top) / rect.height) * CANVAS_HEIGHT),
			CANVAS_HEIGHT,
		),
	];
}

export function useDrawerInput(toolState: ToolState) {
	const [error, setError] = useState<string | null>(null);
	const isDrawingRef = useRef(false);
	const lastPointRef = useRef<DrawPoint | null>(null);
	const pendingPointsRef = useRef<DrawPoint[]>([]);
	const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

	const report = useCallback((res: ApiResponse<null>) => {
		if (!res.success && !IGNORED_ERRORS.has(res.error.code)) {
			setError(getErrorMessage(res.error.code, DRAW_ERRORS));
		}
	}, []);

	const flushPoints = useCallback(() => {
		const points = pendingPointsRef.current.splice(0);

		for (let start = 0; start < points.length; start += MAX_POINTS_PER_EVENT) {
			void drawApi
				.strokePoints({ points: points.slice(start, start + MAX_POINTS_PER_EVENT) })
				.then(report);
		}
	}, [report]);

	const finishStroke = useCallback(() => {
		if (!isDrawingRef.current) {
			return;
		}

		isDrawingRef.current = false;
		lastPointRef.current = null;

		if (timerRef.current) {
			clearInterval(timerRef.current);
			timerRef.current = null;
		}

		flushPoints();
		drawingBoard.endStroke();
		void drawApi.strokeEnd().then(report);
	}, [flushPoints, report]);

	useEffect(() => finishStroke, [finishStroke]);

	const onPointerDown = (event: PointerEvent<HTMLCanvasElement>) => {
		if (event.pointerType === 'mouse' && event.button !== 0) {
			return;
		}

		event.preventDefault();
		finishStroke();
		setError(null);

		const point = toLogicalPoint(event);

		if (toolState.tool === 'FILL') {
			drawingBoard.fill({ type: 'FILL', point, color: toolState.color });
			void drawApi.fill({ point, color: toolState.color }).then(report);
			return;
		}

		const tool = toolState.tool === 'ERASER' ? 'ERASER' : 'BRUSH';
		const color = tool === 'ERASER' ? ERASER_COLOR : toolState.color;

		event.currentTarget.setPointerCapture(event.pointerId);
		drawingBoard.startStroke({
			type: 'STROKE',
			tool,
			color,
			size: toolState.size,
			points: [point],
		});
		void drawApi
			.strokeStart({ tool, color, size: toolState.size, points: [point] })
			.then(report);

		isDrawingRef.current = true;
		lastPointRef.current = point;
		timerRef.current = setInterval(flushPoints, POINTS_BATCH_INTERVAL_MS);
	};

	const onPointerMove = (event: PointerEvent<HTMLCanvasElement>) => {
		if (!isDrawingRef.current) {
			return;
		}

		const point = toLogicalPoint(event);
		const lastPoint = lastPointRef.current;

		if (lastPoint && lastPoint[0] === point[0] && lastPoint[1] === point[1]) {
			return;
		}

		lastPointRef.current = point;
		pendingPointsRef.current.push(point);
		drawingBoard.addPoints([point]);
	};

	const undo = () => {
		finishStroke();
		drawingBoard.undo();
		void drawApi.undo().then(report);
	};

	const clear = () => {
		finishStroke();
		drawingBoard.clear();
		void drawApi.clear().then(report);
	};

	return {
		error,
		undo,
		clear,
		handlers: {
			onPointerDown,
			onPointerMove,
			onPointerUp: finishStroke,
			onPointerCancel: finishStroke,
			onLostPointerCapture: finishStroke,
		},
	};
}
