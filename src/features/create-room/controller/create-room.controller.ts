import { useMutation } from '@tanstack/react-query';
import { ErrorMessages, getErrorMessage } from '@/shared/lib';
import { createRoomApi } from '../api/create-room.api';

export type CreateRoomControllerDTO =
	{ status: 'created'; code: string } | { status: 'error'; message: string };

const CREATE_ROOM_ERRORS: ErrorMessages = {
	UNAUTHORIZED: 'Сначала введите имя или войдите в аккаунт.',
};

export async function createRoomController(): Promise<CreateRoomControllerDTO> {
	const res = await createRoomApi.create({});

	if (res.success) {
		return { status: 'created', code: res.result };
	}

	return { status: 'error', message: getErrorMessage(res.error.code, CREATE_ROOM_ERRORS) };
}

export function useCreateRoom() {
	return useMutation({ mutationFn: createRoomController });
}
