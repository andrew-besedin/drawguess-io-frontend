import { z } from 'zod';

export const roomStateEnumSchema = z.enum([
	'WAITING',
	'CHOOSING_WORD',
	'DRAWING',
	'TURN_RESULTS',
	'GAME_RESULTS',
]);

export const roomSettingsDTOSchema = z.object({
	maxPlayers: z.number(),
	rounds: z.number(),
	drawTimeSeconds: z.number(),
	hintsEnabled: z.boolean(),
	categoryId: z.number(),
});

export type RoomSettingsDTO = z.infer<typeof roomSettingsDTOSchema>;

export const roomPlayerDTOSchema = z.object({
	id: z.string(),
	displayName: z.string(),
	isGuest: z.boolean(),
	isConnected: z.boolean(),
	score: z.number(),
});

export type RoomPlayerDTO = z.infer<typeof roomPlayerDTOSchema>;

export const drawPointDTOSchema = z.tuple([z.number(), z.number()]);

export const strokeOperationDTOSchema = z.object({
	type: z.literal('STROKE'),
	tool: z.enum(['BRUSH', 'ERASER']),
	color: z.string(),
	size: z.number(),
	points: z.array(drawPointDTOSchema),
});

export const fillOperationDTOSchema = z.object({
	type: z.literal('FILL'),
	point: drawPointDTOSchema,
	color: z.string(),
});

export const drawOperationDTOSchema = z.discriminatedUnion('type', [
	strokeOperationDTOSchema,
	fillOperationDTOSchema,
]);

export type DrawOperationDTO = z.infer<typeof drawOperationDTOSchema>;

export const turnEndReasonDTOSchema = z.enum(['ALL_GUESSED', 'TIME_UP', 'DRAWER_LEFT']);

export const turnResultDTOSchema = z.object({
	turnId: z.number(),
	drawerId: z.string(),
	word: z.string().nullable(),
	reason: turnEndReasonDTOSchema,
	points: z.array(z.object({ playerId: z.string(), points: z.number() })),
});

export type TurnResultDTO = z.infer<typeof turnResultDTOSchema>;

export const gameResultDTOSchema = z.object({
	playerId: z.string(),
	displayName: z.string(),
	isGuest: z.boolean(),
	place: z.number(),
	score: z.number(),
	wordsGuessed: z.number(),
	wordsDrawn: z.number(),
});

export type GameResultDTO = z.infer<typeof gameResultDTOSchema>;

export const turnSnapshotDTOSchema = z.object({
	id: z.number(),
	drawerId: z.string(),
	phase: z.enum(['CHOOSING_WORD', 'DRAWING', 'ENDED']),
	deadline: z.number().nullable(),
	mask: z.string().nullable(),
	word: z.string().nullable(),
	wordOptions: z.array(z.string()).nullable(),
	guessedPlayerIds: z.array(z.string()),
	drawOperations: z.array(drawOperationDTOSchema),
});

export type TurnSnapshotDTO = z.infer<typeof turnSnapshotDTOSchema>;

export const roomStateDTOSchema = z.object({
	code: z.string(),
	myPlayerId: z.string(),
	hostId: z.string(),
	state: roomStateEnumSchema,
	settings: roomSettingsDTOSchema,
	players: z.array(roomPlayerDTOSchema),
	game: z.object({ round: z.number(), roundsTotal: z.number() }).nullable(),
	turn: turnSnapshotDTOSchema.nullable(),
	lastTurnResult: turnResultDTOSchema.nullable(),
	gameResults: z.array(gameResultDTOSchema).nullable(),
	resultsUntil: z.number().nullable(),
	serverNow: z.number(),
});

export type RoomStateDTO = z.infer<typeof roomStateDTOSchema>;
