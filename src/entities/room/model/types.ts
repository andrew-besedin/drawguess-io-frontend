export type RoomState = 'WAITING' | 'CHOOSING_WORD' | 'DRAWING' | 'TURN_RESULTS' | 'GAME_RESULTS';

export interface RoomInfo {
	code: string;
	playersCount: number;
	maxPlayers: number;
	state: RoomState;
}

export interface RoomSettings {
	maxPlayers: number;
	rounds: number;
	drawTimeSeconds: number;
	hintsEnabled: boolean;
	categoryId: number;
}

export interface RoomPlayer {
	id: string;
	displayName: string;
	isGuest: boolean;
	isConnected: boolean;
	score: number;
}

export type TurnPhase = 'CHOOSING_WORD' | 'DRAWING' | 'ENDED';

export interface Turn {
	id: number;
	drawerId: string;
	phase: TurnPhase;
	deadline: number | null;
	mask: string | null;
	word: string | null;
	wordOptions: string[] | null;
	guessedPlayerIds: string[];
}

export type TurnEndReason = 'ALL_GUESSED' | 'TIME_UP' | 'DRAWER_LEFT';

export interface TurnResult {
	turnId: number;
	drawerId: string;
	word: string | null;
	reason: TurnEndReason;
	points: { playerId: string; points: number }[];
}

export interface GameResult {
	playerId: string;
	displayName: string;
	isGuest: boolean;
	place: number;
	score: number;
	wordsGuessed: number;
	wordsDrawn: number;
}

export interface Game {
	round: number;
	roundsTotal: number;
}

export interface Room {
	code: string;
	myPlayerId: string;
	hostId: string;
	state: RoomState;
	settings: RoomSettings;
	players: RoomPlayer[];
	game: Game | null;
	turn: Turn | null;
	lastTurnResult: TurnResult | null;
	gameResults: GameResult[] | null;
	resultsUntil: number | null;
}

export type DrawPoint = [number, number];

export type DrawTool = 'BRUSH' | 'ERASER';

export interface StrokeOperation {
	type: 'STROKE';
	tool: DrawTool;
	color: string;
	size: number;
	points: DrawPoint[];
}

export interface FillOperation {
	type: 'FILL';
	point: DrawPoint;
	color: string;
}

export type DrawOperation = StrokeOperation | FillOperation;

export type PlayerLeaveReason = 'LEFT' | 'KICKED' | 'DISCONNECTED';

export type FeedItem = { id: number } & (
	| { type: 'message'; playerId: string; displayName: string; text: string }
	| { type: 'player-joined'; displayName: string }
	| { type: 'player-left'; displayName: string; reason: PlayerLeaveReason }
	| { type: 'host-changed'; displayName: string }
	| { type: 'game-started' }
	| { type: 'game-aborted' }
	| { type: 'turn-choosing'; drawerName: string }
	| { type: 'player-guessed'; displayName: string; points: number }
	| { type: 'close-guess' }
	| { type: 'turn-ended'; word: string | null; reason: TurnEndReason }
);
