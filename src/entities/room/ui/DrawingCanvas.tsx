'use client';

import { CanvasHTMLAttributes, useEffect, useRef } from 'react';
import { BUFFER_HEIGHT, BUFFER_WIDTH } from '../lib/rasterizer';
import { drawingBoard } from '../model/drawing-board';
import styles from './DrawingCanvas.module.scss';

export function DrawingCanvas({ className, ...props }: CanvasHTMLAttributes<HTMLCanvasElement>) {
	const canvasRef = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		const context = canvasRef.current?.getContext('2d');

		if (!context) {
			return undefined;
		}

		const image = new ImageData(drawingBoard.pixels, BUFFER_WIDTH, BUFFER_HEIGHT);
		let frame = 0;

		const paint = () => {
			frame = 0;

			const rect = drawingBoard.takeDirtyRect();

			if (rect) {
				context.putImageData(image, 0, 0, rect.x, rect.y, rect.width, rect.height);
			}
		};

		const schedulePaint = () => {
			if (frame === 0) {
				frame = requestAnimationFrame(paint);
			}
		};

		drawingBoard.takeDirtyRect();
		context.putImageData(image, 0, 0);

		const unsubscribe = drawingBoard.subscribe(schedulePaint);

		return () => {
			unsubscribe();
			cancelAnimationFrame(frame);
		};
	}, []);

	return (
		<canvas
			ref={canvasRef}
			width={BUFFER_WIDTH}
			height={BUFFER_HEIGHT}
			className={`${styles.canvas} ${className ?? ''}`}
			{...props}
		/>
	);
}
