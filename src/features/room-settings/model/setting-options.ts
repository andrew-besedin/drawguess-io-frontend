import type { RoomSettings } from '@/entities/room';
import type { SelectOption } from '@/shared/ui';

export type SettingsPatch = Partial<RoomSettings>;

const range = (from: number, to: number, step = 1) =>
	Array.from({ length: Math.floor((to - from) / step) + 1 }, (_, index) => from + index * step);

const formatSeconds = (seconds: number) => {
	const minutes = Math.floor(seconds / 60);
	const rest = seconds % 60;

	if (minutes === 0) {
		return `${rest} с`;
	}

	return rest === 0 ? `${minutes} мин` : `${minutes} мин ${rest} с`;
};

export const MAX_PLAYERS_OPTIONS: SelectOption[] = range(2, 12).map((value) => ({
	value: String(value),
	label: String(value),
}));

export const ROUNDS_OPTIONS: SelectOption[] = range(1, 10).map((value) => ({
	value: String(value),
	label: String(value),
}));

export const DRAW_TIME_OPTIONS: SelectOption[] = range(30, 180, 10).map((value) => ({
	value: String(value),
	label: formatSeconds(value),
}));
