'use client';

import { useLogout } from '../controller/logout.controller';
import styles from './LogoutButton.module.scss';

export function LogoutButton() {
	const { mutate, isPending } = useLogout();

	return (
		<button
			type="button"
			className={styles.button}
			onClick={() => mutate()}
			disabled={isPending}
		>
			{isPending ? 'Выходим…' : 'Выйти'}
		</button>
	);
}
