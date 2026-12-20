'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/shared/ui';
import { copyInviteLink, getInviteLink } from '../controller/invite-link.controller';
import styles from './InviteLink.module.scss';

const COPIED_RESET_MS = 2000;

type CopyState = 'idle' | 'copied' | 'failed';

export function InviteLink({ code }: { code: string }) {
	const [copyState, setCopyState] = useState<CopyState>('idle');

	useEffect(() => {
		if (copyState !== 'copied') {
			return undefined;
		}

		const timer = setTimeout(() => setCopyState('idle'), COPIED_RESET_MS);

		return () => clearTimeout(timer);
	}, [copyState]);

	const handleCopy = async () => setCopyState((await copyInviteLink(code)) ? 'copied' : 'failed');

	return (
		<section className={styles.invite}>
			<p className={styles.caption}>Код комнаты</p>
			<p className={styles.code}>{code}</p>
			<Button variant="secondary" onClick={() => void handleCopy()}>
				{copyState === 'copied' ? 'Скопировано!' : 'Скопировать ссылку'}
			</Button>
			{copyState === 'failed' && (
				<input
					className={styles.fallback}
					value={getInviteLink(code)}
					aria-label="Ссылка-приглашение"
					onFocus={(event) => event.target.select()}
					readOnly
				/>
			)}
		</section>
	);
}
