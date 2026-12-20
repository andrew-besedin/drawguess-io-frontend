'use client';

import { useEffect, useRef, useState } from 'react';
import { DrawingCanvas } from '@/entities/room';
import { FormError } from '@/shared/ui';
import { useDrawerInput } from '../controller/drawer-input.controller';
import { INITIAL_TOOL_STATE, ToolState } from '../model/draw-tools';
import styles from './DrawerBoard.module.scss';
import { DrawingToolbar } from './DrawingToolbar';

const isTypingTarget = (target: EventTarget | null) =>
	target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement;

export function DrawerBoard() {
	const [toolState, setToolState] = useState(INITIAL_TOOL_STATE);
	const { handlers, undo, clear, error } = useDrawerInput(toolState);
	const undoRef = useRef(undo);

	undoRef.current = undo;

	useEffect(() => {
		const handleKeyDown = (event: KeyboardEvent) => {
			if (
				(event.ctrlKey || event.metaKey) &&
				event.key.toLowerCase() === 'z' &&
				!isTypingTarget(event.target)
			) {
				event.preventDefault();
				undoRef.current();
			}
		};

		window.addEventListener('keydown', handleKeyDown);

		return () => window.removeEventListener('keydown', handleKeyDown);
	}, []);

	const updateTools = (patch: Partial<ToolState>) =>
		setToolState((previous) => ({ ...previous, ...patch }));

	return (
		<div className={styles.board}>
			<DrawingCanvas
				className={`${styles.canvas} ${toolState.tool === 'FILL' ? styles.fill : ''}`}
				{...handlers}
			/>
			<DrawingToolbar
				toolState={toolState}
				onChange={updateTools}
				onUndo={undo}
				onClear={clear}
			/>
			<FormError>{error}</FormError>
		</div>
	);
}
