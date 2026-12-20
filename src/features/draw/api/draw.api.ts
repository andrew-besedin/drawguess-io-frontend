import { z } from 'zod';
import { ApiResponse, emitWithAck } from '@/shared/api';

type DrawPointDTO = [number, number];

export type StrokeStartRequestDTO = {
	tool: 'BRUSH' | 'ERASER';
	color: string;
	size: number;
	points: DrawPointDTO[];
};

export type StrokePointsRequestDTO = {
	points: DrawPointDTO[];
};

export type FillRequestDTO = {
	point: DrawPointDTO;
	color: string;
};

const ackResultSchema = z.null();

export const drawApi = {
	strokeStart(dto: StrokeStartRequestDTO): Promise<ApiResponse<null>> {
		return emitWithAck('draw:stroke-start', dto, ackResultSchema);
	},

	strokePoints(dto: StrokePointsRequestDTO): Promise<ApiResponse<null>> {
		return emitWithAck('draw:stroke-points', dto, ackResultSchema);
	},

	strokeEnd(): Promise<ApiResponse<null>> {
		return emitWithAck('draw:stroke-end', {}, ackResultSchema);
	},

	fill(dto: FillRequestDTO): Promise<ApiResponse<null>> {
		return emitWithAck('draw:fill', dto, ackResultSchema);
	},

	undo(): Promise<ApiResponse<null>> {
		return emitWithAck('draw:undo', {}, ackResultSchema);
	},

	clear(): Promise<ApiResponse<null>> {
		return emitWithAck('draw:clear', {}, ackResultSchema);
	},
};
