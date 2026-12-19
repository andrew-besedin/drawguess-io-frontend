import { getGoogleAuthErrorMessage } from '../controller/google-auth.controller';
import styles from './GoogleAuthError.module.scss';

export function GoogleAuthError({ code }: { code: string | null }) {
	const message = getGoogleAuthErrorMessage(code);

	if (!message) {
		return null;
	}

	return (
		<p className={styles.error} role="alert">
			{message}
		</p>
	);
}
