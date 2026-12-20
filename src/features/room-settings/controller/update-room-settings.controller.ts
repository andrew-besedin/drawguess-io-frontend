import { useMutation } from '@tanstack/react-query';
import { ErrorMessages, getErrorMessage } from '@/shared/lib';
import { roomSettingsApi } from '../api/room-settings.api';
import type { SettingsPatch } from '../model/setting-options';

export type UpdateRoomSettingsControllerDTO =
	{ status: 'saved' } | { status: 'error'; message: string };

const UPDATE_SETTINGS_ERRORS: ErrorMessages = {
	INVALID_SETTINGS: 'Мест не может быть меньше, чем игроков в комнате.',
	INVALID_ROOM_STATE: 'Настройки можно менять только до начала игры.',
	NOT_HOST: 'Менять настройки может только хост.',
	CATEGORY_NOT_FOUND: 'Категория не найдена.',
};

export async function updateRoomSettingsController(
	patch: SettingsPatch,
): Promise<UpdateRoomSettingsControllerDTO> {
	const res = await roomSettingsApi.update({ settings: patch });

	if (res.success) {
		return { status: 'saved' };
	}

	return { status: 'error', message: getErrorMessage(res.error.code, UPDATE_SETTINGS_ERRORS) };
}

export function useUpdateRoomSettings() {
	return useMutation({ mutationFn: updateRoomSettingsController });
}
