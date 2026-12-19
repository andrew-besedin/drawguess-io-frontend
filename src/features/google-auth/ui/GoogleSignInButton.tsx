'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/shared/ui';
import { startGoogleSignIn } from '../controller/google-auth.controller';

export function GoogleSignInButton() {
	const [isRedirecting, setIsRedirecting] = useState(false);

	useEffect(() => {
		const handlePageShow = () => setIsRedirecting(false);

		window.addEventListener('pageshow', handlePageShow);

		return () => window.removeEventListener('pageshow', handlePageShow);
	}, []);

	const handleClick = () => {
		setIsRedirecting(true);
		startGoogleSignIn();
	};

	return (
		<Button variant="secondary" onClick={handleClick} disabled={isRedirecting}>
			{isRedirecting ? 'Переходим в Google…' : 'Войти через Google'}
		</Button>
	);
}
