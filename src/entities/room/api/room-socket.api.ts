import { z } from 'zod';
import { ApiResponse, emitWithAck, onSocketEvent } from '@/shared/api';
import type { RoomActions } from '../model/room.store';
import type {
	DrawOperation,
	DrawPoint,
	FillOperation,
	Room,
	StrokeOperation,
} from '../model/types';
import {
	chatMessageEventDTOSchema,
	drawFillEventDTOSchema,
	drawStrokePointsEventDTOSchema,
	drawStrokeStartEventDTOSchema,
	emptyEventDTOSchema,
	gameFinishedEventDTOSchema,
	gameStartedEventDTOSchema,
	hostChangedEventDTOSchema,
	playerConnectionEventDTOSchema,
	playerJoinedEventDTOSchema,
	playerLeftEventDTOSchema,
	roomCodeEventDTOSchema,
	settingsUpdatedEventDTOSchema,
	turnChoosingWordEventDTOSchema,
	turnCloseGuessEventDTOSchema,
	turnEndedEventDTOSchema,
	turnHintEventDTOSchema,
	turnPlayerGuessedEventDTOSchema,
	turnStartedEventDTOSchema,
	turnWordOptionsEventDTOSchema,
	turnWordRevealedEventDTOSchema,
} from './dto/room-events.dto';
import { roomStateDTOSchema } from './dto/room-state.dto';
import {
	toDrawOperation,
	toDrawPoint,
	toGameResult,
	toRoom,
	toRoomPlayer,
	toRoomSettings,
	toTurnResult,
} from './mappers/room.mapper';

export type RoomEventHandlers = Omit<RoomActions, 'setSnapshot' | 'reset'> & {
	snapshot: (room: Room, serverNow: number, drawOperations: DrawOperation[]) => void;
	kicked: () => void;
	sessionReplaced: () => void;
	drawStrokeStart: (stroke: StrokeOperation) => void;
	drawStrokePoints: (points: DrawPoint[]) => void;
	drawStrokeEnd: () => void;
	drawFill: (fill: FillOperation) => void;
	drawUndo: () => void;
	drawClear: () => void;
};

const ackResultSchema = z.null();

export const roomSocketApi = {
	join(code: string): Promise<ApiResponse<null>> {
		return emitWithAck('room:join', { code }, ackResultSchema);
	},

	leave(): Promise<ApiResponse<null>> {
		return emitWithAck('room:leave', {}, ackResultSchema);
	},

	subscribe(handlers: RoomEventHandlers): () => void {
		const unsubscribers = [
			onSocketEvent('room:state', roomStateDTOSchema, (dto) =>
				handlers.snapshot(
					toRoom(dto),
					dto.serverNow,
					dto.turn?.drawOperations.map(toDrawOperation) ?? [],
				),
			),
			onSocketEvent('draw:stroke-start', drawStrokeStartEventDTOSchema, (dto) =>
				handlers.drawStrokeStart({
					type: 'STROKE',
					tool: dto.tool,
					color: dto.color,
					size: dto.size,
					points: dto.points.map(toDrawPoint),
				}),
			),
			onSocketEvent('draw:stroke-points', drawStrokePointsEventDTOSchema, (dto) =>
				handlers.drawStrokePoints(dto.points.map(toDrawPoint)),
			),
			onSocketEvent('draw:stroke-end', emptyEventDTOSchema, () => handlers.drawStrokeEnd()),
			onSocketEvent('draw:fill', drawFillEventDTOSchema, (dto) =>
				handlers.drawFill({
					type: 'FILL',
					point: toDrawPoint(dto.point),
					color: dto.color,
				}),
			),
			onSocketEvent('draw:undo', emptyEventDTOSchema, () => handlers.drawUndo()),
			onSocketEvent('draw:clear', emptyEventDTOSchema, () => handlers.drawClear()),
			onSocketEvent('room:kicked', roomCodeEventDTOSchema, () => handlers.kicked()),
			onSocketEvent('room:session-replaced', roomCodeEventDTOSchema, () =>
				handlers.sessionReplaced(),
			),
			onSocketEvent('room:player-joined', playerJoinedEventDTOSchema, (dto) =>
				handlers.playerJoined(toRoomPlayer(dto.player)),
			),
			onSocketEvent('room:player-left', playerLeftEventDTOSchema, (dto) =>
				handlers.playerLeft(dto.playerId, dto.reason),
			),
			onSocketEvent('room:player-connection', playerConnectionEventDTOSchema, (dto) =>
				handlers.playerConnection(dto.playerId, dto.isConnected),
			),
			onSocketEvent('room:host-changed', hostChangedEventDTOSchema, (dto) =>
				handlers.hostChanged(dto.hostId),
			),
			onSocketEvent('room:settings-updated', settingsUpdatedEventDTOSchema, (dto) =>
				handlers.settingsUpdated(toRoomSettings(dto.settings)),
			),
			onSocketEvent('room:waiting', emptyEventDTOSchema, () => handlers.backToWaiting()),
			onSocketEvent('game:started', gameStartedEventDTOSchema, (dto) =>
				handlers.gameStarted(dto.roundsTotal),
			),
			onSocketEvent('game:aborted', emptyEventDTOSchema, () => handlers.gameAborted()),
			onSocketEvent('game:finished', gameFinishedEventDTOSchema, (dto) =>
				handlers.gameFinished(
					dto.results.map(toGameResult),
					dto.resultsUntil,
					dto.serverNow,
				),
			),
			onSocketEvent('turn:choosing-word', turnChoosingWordEventDTOSchema, (dto) =>
				handlers.turnChoosing(
					{
						turnId: dto.turnId,
						round: dto.round,
						drawerId: dto.drawerId,
						deadline: dto.deadline,
					},
					dto.serverNow,
				),
			),
			onSocketEvent('turn:word-options', turnWordOptionsEventDTOSchema, (dto) =>
				handlers.wordOptions(dto.turnId, dto.wordOptions),
			),
			onSocketEvent('turn:started', turnStartedEventDTOSchema, (dto) =>
				handlers.turnStarted(
					{
						turnId: dto.turnId,
						drawerId: dto.drawerId,
						mask: dto.mask,
						word: dto.word,
						deadline: dto.deadline,
					},
					dto.serverNow,
				),
			),
			onSocketEvent('turn:hint', turnHintEventDTOSchema, (dto) =>
				handlers.hint(dto.turnId, dto.mask),
			),
			onSocketEvent('turn:player-guessed', turnPlayerGuessedEventDTOSchema, (dto) =>
				handlers.playerGuessed(dto.turnId, dto.playerId, dto.points),
			),
			onSocketEvent('turn:word-revealed', turnWordRevealedEventDTOSchema, (dto) =>
				handlers.wordRevealed(dto.turnId, dto.word),
			),
			onSocketEvent('turn:close-guess', turnCloseGuessEventDTOSchema, (dto) =>
				handlers.closeGuess(dto.turnId),
			),
			onSocketEvent('turn:ended', turnEndedEventDTOSchema, (dto) =>
				handlers.turnEnded(
					toTurnResult(dto),
					dto.players.map(toRoomPlayer),
					dto.resultsUntil,
					dto.serverNow,
				),
			),
			onSocketEvent('chat:message', chatMessageEventDTOSchema, (dto) =>
				handlers.chatMessage(dto.playerId, dto.displayName, dto.text),
			),
		];

		return () => unsubscribers.forEach((unsubscribe) => unsubscribe());
	},
};
