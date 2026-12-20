'use client';

import { Button, FormError } from '@/shared/ui';
import { useChooseWord } from '../controller/choose-word.controller';
import styles from './WordChoice.module.scss';

export function WordChoice({ options }: { options: string[] }) {
	const { mutate, isPending, data } = useChooseWord();

	const isLocked = isPending || data?.status === 'chosen';

	return (
		<div className={styles.choice}>
			<p className={styles.title}>Выберите слово</p>
			<div className={styles.options}>
				{options.map((word) => (
					<Button key={word} onClick={() => mutate(word)} disabled={isLocked}>
						{word}
					</Button>
				))}
			</div>
			<FormError>{data?.status === 'error' ? data.message : null}</FormError>
		</div>
	);
}
