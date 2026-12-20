export type DrawingTool = 'BRUSH' | 'ERASER' | 'FILL';

export interface ToolState {
	tool: DrawingTool;
	color: string;
	size: number;
}

export const INITIAL_TOOL_STATE: ToolState = {
	tool: 'BRUSH',
	color: '#000000',
	size: 8,
};
