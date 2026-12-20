'use client';

import { BRUSH_SIZES, PALETTE } from '@/entities/room';
import type { DrawingTool, ToolState } from '../model/draw-tools';
import styles from './DrawingToolbar.module.scss';

const TOOLS: { tool: DrawingTool; label: string }[] = [
	{ tool: 'BRUSH', label: 'Кисть' },
	{ tool: 'ERASER', label: 'Ластик' },
	{ tool: 'FILL', label: 'Заливка' },
];

const MAX_DOT_PX = 28;

interface DrawingToolbarProps {
	toolState: ToolState;
	onChange: (patch: Partial<ToolState>) => void;
	onUndo: () => void;
	onClear: () => void;
}

export function DrawingToolbar({ toolState, onChange, onUndo, onClear }: DrawingToolbarProps) {
	return (
		<div className={styles.toolbar}>
			<div className={styles.group} role="group" aria-label="Инструмент">
				{TOOLS.map(({ tool, label }) => (
					<button
						key={tool}
						type="button"
						className={`${styles.tool} ${toolState.tool === tool ? styles.active : ''}`}
						aria-pressed={toolState.tool === tool}
						onClick={() => onChange({ tool })}
					>
						{label}
					</button>
				))}
			</div>
			<div className={styles.group} role="group" aria-label="Толщина">
				{BRUSH_SIZES.map((size) => (
					<button
						key={size}
						type="button"
						className={`${styles.size} ${toolState.size === size ? styles.active : ''}`}
						aria-pressed={toolState.size === size}
						aria-label={`Толщина ${size}`}
						onClick={() => onChange({ size })}
					>
						<span
							className={styles.dot}
							style={{
								width: Math.min(size, MAX_DOT_PX),
								height: Math.min(size, MAX_DOT_PX),
							}}
						/>
					</button>
				))}
			</div>
			<div className={styles.palette} role="group" aria-label="Цвет">
				{PALETTE.map((color) => (
					<button
						key={color}
						type="button"
						className={`${styles.swatch} ${toolState.color === color ? styles.selected : ''}`}
						style={{ backgroundColor: color }}
						aria-pressed={toolState.color === color}
						aria-label={`Цвет ${color}`}
						title={color}
						onClick={() =>
							onChange(
								toolState.tool === 'ERASER' ? { color, tool: 'BRUSH' } : { color },
							)
						}
					/>
				))}
			</div>
			<div className={styles.group}>
				<button type="button" className={styles.tool} onClick={onUndo}>
					Отменить
				</button>
				<button type="button" className={styles.tool} onClick={onClear}>
					Очистить
				</button>
			</div>
		</div>
	);
}
