import { useEffect, useState } from 'react';
import { connectSocket, disconnectSocket, onSocketConnect, useSocketStatus } from '@/shared/api';
import { ErrorMessages, getErrorMessage } from '@/shared/lib';
import { roomSocketApi } from '../api/room-socket.api';
import { drawingBoard } from '../model/drawing-board';
import { useRoomStore } from '../model/room.store';

export type RoomClosedReason =
	'not-found' | 'full' | 'kicked' | 'replaced' | 'unauthorized' | 'failed';

export type RoomSessionControllerDTO =
	| { status: 'connecting' }
	| { status: 'joined'; isReconnecting: boolean }
	| { status: 'closed'; reason: RoomClosedReason; message: string; canRetry: boolean };

type ClosedRoomSession = Extract<RoomSessionControllerDTO, { status: 'closed' }>;

const CLOSED_REASONS: Record<string, RoomClosedReason> = {
	ROOM_NOT_FOUND: 'not-found',
	ROOM_FULL: 'full',
	KICKED_FROM_ROOM: 'kicked',
	SESSION_REPLACED: 'replaced',
	UNAUTHORIZED: 'unauthorized',
};

const CLOSED_MESSAGES: ErrorMessages = {
	ROOM_NOT_FOUND: 'Комната не найдена. Возможно, игра уже закончилась.',
	ROOM_FULL: 'В комнате нет свободных мест.',
	KICKED_FROM_ROOM: 'Хост исключил вас из комнаты.',
	SESSION_REPLACED: 'Игра открыта в другой вкладке.',
	UNAUTHORIZED: 'Сессия истекла. Войдите снова или зайдите как гость.',
	SERVER_CLOSED: 'Сервер закрыл соединение.',
};

const NOT_RETRYABLE: RoomClosedReason[] = ['not-found', 'kicked'];

function toClosed(code: string): ClosedRoomSession {
	const reason = CLOSED_REASONS[code] ?? 'failed';

	return {
		status: 'closed',
		reason,
		message: getErrorMessage(code, CLOSED_MESSAGES),
		canRetry: !NOT_RETRYABLE.includes(reason),
	};
}

export function useRoomSession(code: string) {
	const actions = useRoomStore((store) => store.actions);
	const hasRoom = useRoomStore((store) => store.room !== null);
	const socketStatus = useSocketStatus((store) => store.status);
	const [closed, setClosed] = useState<ClosedRoomSession | null>(null);
	const [attempt, setAttempt] = useState(0);

	useEffect(() => {
		let isActive = true;

		const close = (errorCode: string) => {
			if (isActive) {
				setClosed(toClosed(errorCode));
			}
		};

		const join = async () => {
			const res = await roomSocketApi.join(code);

			if (!res.success && res.error.code !== 'NETWORK_ERROR') {
				close(res.error.code);
			}
		};

		const unsubscribe = roomSocketApi.subscribe({
			...actions,
			snapshot: (room, serverNow, drawOperations) => {
				actions.setSnapshot(room, serverNow);
				drawingBoard.reset(drawOperations);
			},
			kicked: () => close('KICKED_FROM_ROOM'),
			sessionReplaced: () => close('SESSION_REPLACED'),
			turnChoosing: (params, serverNow) => {
				drawingBoard.clear();
				actions.turnChoosing(params, serverNow);
			},
			backToWaiting: () => {
				drawingBoard.clear();
				actions.backToWaiting();
			},
			gameAborted: () => {
				drawingBoard.clear();
				actions.gameAborted();
			},
			gameFinished: (results, resultsUntil, serverNow) => {
				drawingBoard.clear();
				actions.gameFinished(results, resultsUntil, serverNow);
			},
			drawStrokeStart: (stroke) => drawingBoard.startStroke(stroke),
			drawStrokePoints: (points) => drawingBoard.addPoints(points),
			drawStrokeEnd: () => drawingBoard.endStroke(),
			drawFill: (fill) => drawingBoard.fill(fill),
			drawUndo: () => drawingBoard.undo(),
			drawClear: () => drawingBoard.clear(),
		});
		const unsubscribeConnect = onSocketConnect(() => void join());

		connectSocket();

		if (useSocketStatus.getState().status === 'connected') {
			void join();
		}

		return () => {
			isActive = false;
			unsubscribeConnect();
			unsubscribe();
			void roomSocketApi.leave();
			disconnectSocket();
			actions.reset();
			drawingBoard.clear();
		};
	}, [code, actions, attempt]);

	const retry = () => {
		setClosed(null);
		setAttempt((value) => value + 1);
	};

	let session: RoomSessionControllerDTO;

	if (closed) {
		session = closed;
	} else if (socketStatus === 'unauthorized') {
		session = toClosed('UNAUTHORIZED');
	} else if (socketStatus === 'closed') {
		session = toClosed('SERVER_CLOSED');
	} else if (!hasRoom) {
		session = { status: 'connecting' };
	} else {
		session = { status: 'joined', isReconnecting: socketStatus !== 'connected' };
	}

	return { session, retry };
}
