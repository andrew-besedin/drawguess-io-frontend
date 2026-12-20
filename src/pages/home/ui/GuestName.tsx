'use client';

import { useState } from 'react';
import { GuestLoginForm } from '@/features/guest-login';
import { Button } from '@/shared/ui';
import styles from './HomePage.module.scss';

interface GuestNameProps {
	displayName: string;
}

export function GuestName({ displayName }: GuestNameProps) {
	const [isEditing, setIsEditing] = useState(false);

	if (isEditing) {
		return (
			<div className={styles.guestName}>
				<GuestLoginForm
					initialDisplayName={displayName}
					submitLabel="Сохранить"
					pendingLabel="Сохраняем…"
					onSuccess={() => setIsEditing(false)}
				/>
				<Button variant="secondary" onClick={() => setIsEditing(false)}>
					Отмена
				</Button>
			</div>
		);
	}

	return (
		<div className={styles.guestName}>
			<p className={styles.prompt}>Ты играешь как «{displayName}»</p>
			<Button variant="secondary" onClick={() => setIsEditing(true)}>
				Сменить имя
			</Button>
		</div>
	);
}
