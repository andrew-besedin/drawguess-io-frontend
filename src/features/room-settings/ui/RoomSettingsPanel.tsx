'use client';

import { useCategories } from '@/entities/category';
import { useRoomStore } from '@/entities/room';
import { Checkbox, FormError, Select, SelectOption } from '@/shared/ui';
import { useUpdateRoomSettings } from '../controller/update-room-settings.controller';
import {
	DRAW_TIME_OPTIONS,
	MAX_PLAYERS_OPTIONS,
	ROUNDS_OPTIONS,
	SettingsPatch,
} from '../model/setting-options';
import styles from './RoomSettingsPanel.module.scss';

export function RoomSettingsPanel() {
	const settings = useRoomStore((store) => store.room?.settings);
	const isHost = useRoomStore((store) => store.room?.hostId === store.room?.myPlayerId);
	const { data: categories } = useCategories();
	const { mutate, isPending, data } = useUpdateRoomSettings();

	if (!settings) {
		return null;
	}

	const isDisabled = !isHost || isPending;
	const update = (patch: SettingsPatch) => mutate(patch);

	const categoryOptions: SelectOption[] =
		categories?.status === 'ready'
			? categories.categories.map((category) => ({
					value: String(category.id),
					label: category.name,
				}))
			: [{ value: String(settings.categoryId), label: 'Загрузка…' }];

	return (
		<section className={styles.panel}>
			<h3 className={styles.title}>Настройки</h3>
			<div className={styles.grid}>
				<Select
					label="Категория слов"
					options={categoryOptions}
					value={String(settings.categoryId)}
					onChange={(value) => update({ categoryId: Number(value) })}
					disabled={isDisabled || categories?.status !== 'ready'}
				/>
				<Select
					label="Игроков"
					options={MAX_PLAYERS_OPTIONS}
					value={String(settings.maxPlayers)}
					onChange={(value) => update({ maxPlayers: Number(value) })}
					disabled={isDisabled}
				/>
				<Select
					label="Раундов"
					options={ROUNDS_OPTIONS}
					value={String(settings.rounds)}
					onChange={(value) => update({ rounds: Number(value) })}
					disabled={isDisabled}
				/>
				<Select
					label="Время на рисунок"
					options={DRAW_TIME_OPTIONS}
					value={String(settings.drawTimeSeconds)}
					onChange={(value) => update({ drawTimeSeconds: Number(value) })}
					disabled={isDisabled}
				/>
			</div>
			<Checkbox
				label="Подсказки (открывать буквы)"
				checked={settings.hintsEnabled}
				onChange={(hintsEnabled) => update({ hintsEnabled })}
				disabled={isDisabled}
			/>
			<FormError>{data?.status === 'error' ? data.message : null}</FormError>
		</section>
	);
}
