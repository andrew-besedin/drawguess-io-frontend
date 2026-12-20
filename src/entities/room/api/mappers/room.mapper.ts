import type {
	DrawOperation,
	DrawPoint,
	GameResult,
	Room,
	RoomPlayer,
	RoomSettings,
	Turn,
	TurnResult,
} from '../../model/types';
import type {
	DrawOperationDTO,
	GameResultDTO,
	RoomPlayerDTO,
	RoomSettingsDTO,
	RoomStateDTO,
	TurnResultDTO,
	TurnSnapshotDTO,
} from '../dto/room-state.dto';

export const toDrawPoint = ([x, y]: [number, number]): DrawPoint => [x, y];

export const toDrawOperation = (dto: DrawOperationDTO): DrawOperation =>
	dto.type === 'STROKE'
		? {
				type: 'STROKE',
				tool: dto.tool,
				color: dto.color,
				size: dto.size,
				points: dto.points.map(toDrawPoint),
			}
		: { type: 'FILL', point: toDrawPoint(dto.point), color: dto.color };

export const toRoomSettings = (dto: RoomSettingsDTO): RoomSettings => ({
	maxPlayers: dto.maxPlayers,
	rounds: dto.rounds,
	drawTimeSeconds: dto.drawTimeSeconds,
	hintsEnabled: dto.hintsEnabled,
	categoryId: dto.categoryId,
});

export const toRoomPlayer = (dto: RoomPlayerDTO): RoomPlayer => ({
	id: dto.id,
	displayName: dto.displayName,
	isGuest: dto.isGuest,
	isConnected: dto.isConnected,
	score: dto.score,
});

export const toTurn = (dto: TurnSnapshotDTO): Turn => ({
	id: dto.id,
	drawerId: dto.drawerId,
	phase: dto.phase,
	deadline: dto.deadline,
	mask: dto.mask,
	word: dto.word,
	wordOptions: dto.wordOptions,
	guessedPlayerIds: dto.guessedPlayerIds,
});

export const toTurnResult = (dto: TurnResultDTO): TurnResult => ({
	turnId: dto.turnId,
	drawerId: dto.drawerId,
	word: dto.word,
	reason: dto.reason,
	points: dto.points.map((entry) => ({ playerId: entry.playerId, points: entry.points })),
});

export const toGameResult = (dto: GameResultDTO): GameResult => ({
	playerId: dto.playerId,
	displayName: dto.displayName,
	isGuest: dto.isGuest,
	place: dto.place,
	score: dto.score,
	wordsGuessed: dto.wordsGuessed,
	wordsDrawn: dto.wordsDrawn,
});

export const toRoom = (dto: RoomStateDTO): Room => ({
	code: dto.code,
	myPlayerId: dto.myPlayerId,
	hostId: dto.hostId,
	state: dto.state,
	settings: toRoomSettings(dto.settings),
	players: dto.players.map(toRoomPlayer),
	game: dto.game && { round: dto.game.round, roundsTotal: dto.game.roundsTotal },
	turn: dto.turn && toTurn(dto.turn),
	lastTurnResult: dto.lastTurnResult && toTurnResult(dto.lastTurnResult),
	gameResults: dto.gameResults && dto.gameResults.map(toGameResult),
	resultsUntil: dto.resultsUntil,
});
