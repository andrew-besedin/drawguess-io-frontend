import { create } from 'zustand';
import type {
	FeedItem,
	GameResult,
	PlayerLeaveReason,
	Room,
	RoomPlayer,
	RoomSettings,
	Turn,
	TurnResult,
} from './types';

const FEED_LIMIT = 200;
const UNKNOWN_PLAYER_NAME = 'Игрок';

type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;

type NewFeedItem = DistributiveOmit<FeedItem, 'id'>;

export interface TurnChoosingParams {
	turnId: number;
	round: number;
	drawerId: string;
	deadline: number;
}

export interface TurnStartedParams {
	turnId: number;
	drawerId: string;
	mask: string;
	word: string | null;
	deadline: number;
}

export interface RoomActions {
	setSnapshot: (room: Room, serverNow: number) => void;
	reset: () => void;
	playerJoined: (player: RoomPlayer) => void;
	playerLeft: (playerId: string, reason: PlayerLeaveReason) => void;
	playerConnection: (playerId: string, isConnected: boolean) => void;
	hostChanged: (hostId: string) => void;
	settingsUpdated: (settings: RoomSettings) => void;
	backToWaiting: () => void;
	gameStarted: (roundsTotal: number) => void;
	gameAborted: () => void;
	gameFinished: (results: GameResult[], resultsUntil: number, serverNow: number) => void;
	turnChoosing: (params: TurnChoosingParams, serverNow: number) => void;
	wordOptions: (turnId: number, wordOptions: string[]) => void;
	turnStarted: (params: TurnStartedParams, serverNow: number) => void;
	hint: (turnId: number, mask: string) => void;
	playerGuessed: (turnId: number, playerId: string, points: number) => void;
	wordRevealed: (turnId: number, word: string) => void;
	closeGuess: (turnId: number) => void;
	turnEnded: (
		result: TurnResult,
		players: RoomPlayer[],
		resultsUntil: number,
		serverNow: number,
	) => void;
	chatMessage: (playerId: string, displayName: string, text: string) => void;
}

interface RoomStore {
	room: Room | null;
	feed: FeedItem[];
	clockOffset: number;
	actions: RoomActions;
}

let feedSequence = 0;

const appendFeed = (feed: FeedItem[], item: NewFeedItem): FeedItem[] => {
	feedSequence += 1;

	return [...feed.slice(-(FEED_LIMIT - 1)), { ...item, id: feedSequence } as FeedItem];
};

const nameOf = (room: Room, playerId: string) =>
	room.players.find((player) => player.id === playerId)?.displayName ?? UNKNOWN_PLAYER_NAME;

const withZeroScores = (players: RoomPlayer[]) =>
	players.map((player) => ({ ...player, score: 0 }));

const toWaiting = (room: Room): Room => ({
	...room,
	state: 'WAITING',
	players: withZeroScores(room.players),
	game: null,
	turn: null,
	lastTurnResult: null,
	gameResults: null,
	resultsUntil: null,
});

const isCurrentTurn = (room: Room, turnId: number) => room.turn?.id === turnId;

const getClockOffset = (serverNow: number) => serverNow - Date.now();

export const useRoomStore = create<RoomStore>()((set) => {
	const updateRoom = (update: (room: Room, store: RoomStore) => Partial<RoomStore> | null) =>
		set((store) => (store.room ? (update(store.room, store) ?? {}) : {}));

	const updateTurn = (turnId: number, update: (turn: Turn) => Partial<Turn>) =>
		updateRoom((room) =>
			room.turn && isCurrentTurn(room, turnId)
				? { room: { ...room, turn: { ...room.turn, ...update(room.turn) } } }
				: null,
		);

	return {
		room: null,
		feed: [],
		clockOffset: 0,
		actions: {
			setSnapshot: (room, serverNow) =>
				set((store) => ({
					room,
					clockOffset: getClockOffset(serverNow),
					feed: store.room?.code === room.code ? store.feed : [],
				})),

			reset: () => set({ room: null, feed: [], clockOffset: 0 }),

			playerJoined: (player) =>
				updateRoom((room, store) => ({
					room: {
						...room,
						players: [...room.players.filter(({ id }) => id !== player.id), player],
					},
					feed: appendFeed(store.feed, {
						type: 'player-joined',
						displayName: player.displayName,
					}),
				})),

			playerLeft: (playerId, reason) =>
				updateRoom((room, store) => ({
					room: { ...room, players: room.players.filter(({ id }) => id !== playerId) },
					feed: appendFeed(store.feed, {
						type: 'player-left',
						displayName: nameOf(room, playerId),
						reason,
					}),
				})),

			playerConnection: (playerId, isConnected) =>
				updateRoom((room) => ({
					room: {
						...room,
						players: room.players.map((player) =>
							player.id === playerId ? { ...player, isConnected } : player,
						),
					},
				})),

			hostChanged: (hostId) =>
				updateRoom((room, store) => ({
					room: { ...room, hostId },
					feed: appendFeed(store.feed, {
						type: 'host-changed',
						displayName: nameOf(room, hostId),
					}),
				})),

			settingsUpdated: (settings) => updateRoom((room) => ({ room: { ...room, settings } })),

			backToWaiting: () => updateRoom((room) => ({ room: toWaiting(room) })),

			gameStarted: (roundsTotal) =>
				updateRoom((room, store) => ({
					room: {
						...room,
						players: withZeroScores(room.players),
						game: { round: 0, roundsTotal },
						lastTurnResult: null,
						gameResults: null,
						resultsUntil: null,
					},
					feed: appendFeed(store.feed, { type: 'game-started' }),
				})),

			gameAborted: () =>
				updateRoom((room, store) => ({
					room: toWaiting(room),
					feed: appendFeed(store.feed, { type: 'game-aborted' }),
				})),

			gameFinished: (results, resultsUntil, serverNow) =>
				updateRoom((room) => ({
					room: {
						...room,
						state: 'GAME_RESULTS',
						turn: null,
						gameResults: results,
						resultsUntil,
					},
					clockOffset: getClockOffset(serverNow),
				})),

			turnChoosing: ({ turnId, round, drawerId, deadline }, serverNow) =>
				updateRoom((room, store) => ({
					room: {
						...room,
						state: 'CHOOSING_WORD',
						game: room.game && { ...room.game, round },
						turn: {
							id: turnId,
							drawerId,
							phase: 'CHOOSING_WORD',
							deadline,
							mask: null,
							word: null,
							wordOptions: null,
							guessedPlayerIds: [],
						},
						lastTurnResult: null,
						resultsUntil: null,
					},
					clockOffset: getClockOffset(serverNow),
					feed: appendFeed(store.feed, {
						type: 'turn-choosing',
						drawerName: nameOf(room, drawerId),
					}),
				})),

			wordOptions: (turnId, wordOptions) => updateTurn(turnId, () => ({ wordOptions })),

			turnStarted: ({ turnId, drawerId, mask, word, deadline }, serverNow) =>
				updateRoom((room) => ({
					room: {
						...room,
						state: 'DRAWING',
						turn: {
							id: turnId,
							drawerId,
							phase: 'DRAWING',
							deadline,
							mask,
							word,
							wordOptions: null,
							guessedPlayerIds: isCurrentTurn(room, turnId)
								? (room.turn?.guessedPlayerIds ?? [])
								: [],
						},
					},
					clockOffset: getClockOffset(serverNow),
				})),

			hint: (turnId, mask) => updateTurn(turnId, () => ({ mask })),

			playerGuessed: (turnId, playerId, points) =>
				updateRoom((room, store) => {
					if (!room.turn || !isCurrentTurn(room, turnId)) {
						return null;
					}

					return {
						room: {
							...room,
							turn: {
								...room.turn,
								guessedPlayerIds: [...room.turn.guessedPlayerIds, playerId],
							},
						},
						feed: appendFeed(store.feed, {
							type: 'player-guessed',
							displayName: nameOf(room, playerId),
							points,
						}),
					};
				}),

			wordRevealed: (turnId, word) => updateTurn(turnId, () => ({ word })),

			closeGuess: (turnId) =>
				updateRoom((room, store) =>
					isCurrentTurn(room, turnId)
						? { feed: appendFeed(store.feed, { type: 'close-guess' }) }
						: null,
				),

			turnEnded: (result, players, resultsUntil, serverNow) =>
				updateRoom((room, store) => ({
					room: {
						...room,
						state: 'TURN_RESULTS',
						players,
						turn: room.turn && {
							...room.turn,
							phase: 'ENDED',
							deadline: null,
							word: result.word ?? room.turn.word,
						},
						lastTurnResult: result,
						resultsUntil,
					},
					clockOffset: getClockOffset(serverNow),
					feed: appendFeed(store.feed, {
						type: 'turn-ended',
						word: result.word,
						reason: result.reason,
					}),
				})),

			chatMessage: (playerId, displayName, text) =>
				set((store) => ({
					feed: appendFeed(store.feed, { type: 'message', playerId, displayName, text }),
				})),
		},
	};
});
