import { z } from 'zod';
import {
	drawPointDTOSchema,
	fillOperationDTOSchema,
	gameResultDTOSchema,
	roomPlayerDTOSchema,
	roomSettingsDTOSchema,
	strokeOperationDTOSchema,
	turnResultDTOSchema,
} from './room-state.dto';

export const emptyEventDTOSchema = z.object({});

export const roomCodeEventDTOSchema = z.object({ code: z.string() });

export const playerJoinedEventDTOSchema = z.object({ player: roomPlayerDTOSchema });

export type PlayerJoinedEventDTO = z.infer<typeof playerJoinedEventDTOSchema>;

export const playerLeftEventDTOSchema = z.object({
	playerId: z.string(),
	reason: z.enum(['LEFT', 'KICKED', 'DISCONNECTED']),
});

export const playerConnectionEventDTOSchema = z.object({
	playerId: z.string(),
	isConnected: z.boolean(),
});

export const hostChangedEventDTOSchema = z.object({ hostId: z.string() });

export const settingsUpdatedEventDTOSchema = z.object({ settings: roomSettingsDTOSchema });

export const gameStartedEventDTOSchema = z.object({ roundsTotal: z.number() });

export const gameFinishedEventDTOSchema = z.object({
	results: z.array(gameResultDTOSchema),
	resultsUntil: z.number(),
	serverNow: z.number(),
});

export const turnChoosingWordEventDTOSchema = z.object({
	turnId: z.number(),
	round: z.number(),
	drawerId: z.string(),
	deadline: z.number(),
	serverNow: z.number(),
});

export const turnWordOptionsEventDTOSchema = z.object({
	turnId: z.number(),
	wordOptions: z.array(z.string()),
});

export const turnStartedEventDTOSchema = z.object({
	turnId: z.number(),
	drawerId: z.string(),
	mask: z.string(),
	word: z.string().nullable(),
	deadline: z.number(),
	serverNow: z.number(),
});

export const turnHintEventDTOSchema = z.object({ turnId: z.number(), mask: z.string() });

export const turnPlayerGuessedEventDTOSchema = z.object({
	turnId: z.number(),
	playerId: z.string(),
	points: z.number(),
});

export const turnWordRevealedEventDTOSchema = z.object({ turnId: z.number(), word: z.string() });

export const turnCloseGuessEventDTOSchema = z.object({ turnId: z.number() });

export const turnEndedEventDTOSchema = turnResultDTOSchema.extend({
	players: z.array(roomPlayerDTOSchema),
	resultsUntil: z.number(),
	serverNow: z.number(),
});

export type TurnEndedEventDTO = z.infer<typeof turnEndedEventDTOSchema>;

export const chatMessageEventDTOSchema = z.object({
	id: z.number(),
	playerId: z.string(),
	displayName: z.string(),
	text: z.string(),
	sentAt: z.number(),
});

export const drawStrokeStartEventDTOSchema = strokeOperationDTOSchema;

export const drawStrokePointsEventDTOSchema = z.object({ points: z.array(drawPointDTOSchema) });

export const drawFillEventDTOSchema = fillOperationDTOSchema;
