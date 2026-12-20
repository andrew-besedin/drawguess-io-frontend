import { useMutation } from '@tanstack/react-query';
import { ErrorMessages, getErrorMessage } from '@/shared/lib';
import { joinRoomService } from '../service/join-room.service';

export type JoinRoomControllerDTO =
	| { status: 'found'; code: string }
	| { status: 'error'; codeError: string | null; formError: string | null };

const ROOM_CODE_ERRORS: ErrorMessages = {
	INVALID_ROOM_CODE: 'Код комнаты — 6 букв и цифр',
	ROOM_NOT_FOUND: 'Комната не найдена. Проверьте код.',
	ROOM_FULL: 'В комнате нет свободных мест.',
};

export async function joinRoomController(code: string): Promise<JoinRoomControllerDTO> {
	const res = await joinRoomService.findRoom(code);

	if (res.success) {
		return { status: 'found', code: res.data };
	}

	const codeError = ROOM_CODE_ERRORS[res.error];

	if (codeError) {
		return { status: 'error', codeError, formError: null };
	}

	return { status: 'error', codeError: null, formError: getErrorMessage(res.error) };
}

export function useJoinRoom() {
	return useMutation({ mutationFn: joinRoomController });
}
