export type RoomState = 'WAITING' | 'CHOOSING_WORD' | 'DRAWING' | 'TURN_RESULTS' | 'GAME_RESULTS';

export interface RoomInfo {
	code: string;
	playersCount: number;
	maxPlayers: number;
	state: RoomState;
}
