export interface User {
	kind: 'user';
	id: string;
	email: string;
	displayName: string;
}

export interface Guest {
	kind: 'guest';
	id: string;
	displayName: string;
}

export type Identity = User | Guest;
