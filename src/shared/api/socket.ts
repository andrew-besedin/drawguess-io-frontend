import { io, Socket } from 'socket.io-client';
import { z } from 'zod';
import { create } from 'zustand';
import { ApiResponse, apiError, parseEnvelope, parseResult } from './envelope';
import { http, refreshSession } from './http';

export type SocketStatus =
	'idle' | 'connecting' | 'connected' | 'reconnecting' | 'unauthorized' | 'closed';

export const useSocketStatus = create<{ status: SocketStatus }>(() => ({ status: 'idle' }));

const ACK_TIMEOUT_MS = 5000;
const RECONNECT_BASE_DELAY_MS = 1000;
const RECONNECT_MAX_DELAY_MS = 10000;
const UNAUTHORIZED_MESSAGE = 'UNAUTHORIZED';

let socket: Socket | null = null;
let isWanted = false;
let attempt = 0;
let hasRetriedUnauthorized = false;
let reconnectTimer: ReturnType<typeof setTimeout> | null = null;

const setStatus = (status: SocketStatus) => useSocketStatus.setState({ status });

function clearReconnectTimer() {
	if (reconnectTimer) {
		clearTimeout(reconnectTimer);
		reconnectTimer = null;
	}
}

async function openConnection() {
	await http.get('/auth/me', z.unknown());

	if (isWanted) {
		getSocket().connect();
	}
}

function scheduleReconnect() {
	const delay = Math.min(RECONNECT_BASE_DELAY_MS * 2 ** attempt, RECONNECT_MAX_DELAY_MS);

	attempt += 1;
	setStatus('reconnecting');
	clearReconnectTimer();
	reconnectTimer = setTimeout(() => {
		reconnectTimer = null;
		void openConnection();
	}, delay);
}

async function handleConnectError(error: Error) {
	if (!isWanted) {
		return;
	}

	if (error.message !== UNAUTHORIZED_MESSAGE) {
		scheduleReconnect();
		return;
	}

	if (!hasRetriedUnauthorized && (await refreshSession())) {
		hasRetriedUnauthorized = true;
		getSocket().connect();
		return;
	}

	isWanted = false;
	setStatus('unauthorized');
}

function getSocket(): Socket {
	if (socket) {
		return socket;
	}

	socket = io({
		autoConnect: false,
		reconnection: false,
		withCredentials: true,
		transports: ['websocket', 'polling'],
		tryAllTransports: true,
	});

	socket.on('connect', () => {
		attempt = 0;
		hasRetriedUnauthorized = false;
		setStatus('connected');
	});

	socket.on('connect_error', (error) => {
		void handleConnectError(error);
	});

	socket.on('disconnect', (reason) => {
		if (!isWanted || reason === 'io client disconnect') {
			return;
		}

		if (reason === 'io server disconnect') {
			isWanted = false;
			setStatus('closed');
			return;
		}

		scheduleReconnect();
	});

	return socket;
}

export function connectSocket() {
	if (isWanted) {
		return;
	}

	isWanted = true;
	attempt = 0;
	hasRetriedUnauthorized = false;
	setStatus('connecting');
	void openConnection();
}

export function disconnectSocket() {
	isWanted = false;
	clearReconnectTimer();
	socket?.disconnect();
	setStatus('idle');
}

export async function emitWithAck<T>(
	event: string,
	params: object,
	schema: z.ZodType<T>,
): Promise<ApiResponse<T>> {
	const activeSocket = getSocket();

	if (!activeSocket.connected) {
		return apiError('NETWORK_ERROR');
	}

	try {
		const raw: unknown = await activeSocket.timeout(ACK_TIMEOUT_MS).emitWithAck(event, params);

		return parseResult(parseEnvelope(raw), schema);
	} catch {
		return apiError('NETWORK_ERROR');
	}
}

export function onSocketEvent<T>(
	event: string,
	schema: z.ZodType<T>,
	handler: (payload: T) => void,
): () => void {
	const activeSocket = getSocket();

	const listener = (raw: unknown) => {
		const parsed = schema.safeParse(raw);

		if (parsed.success) {
			handler(parsed.data);
		}
	};

	activeSocket.on(event, listener);

	return () => {
		activeSocket.off(event, listener);
	};
}

export function onSocketConnect(handler: () => void): () => void {
	const activeSocket = getSocket();

	activeSocket.on('connect', handler);

	return () => {
		activeSocket.off('connect', handler);
	};
}
