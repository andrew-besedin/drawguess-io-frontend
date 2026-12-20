import { useEffect, useState } from 'react';
import { useRoomStore } from '../model/room.store';

const TICK_MS = 250;

export function useCountdown(deadline: number | null | undefined): number | null {
	const clockOffset = useRoomStore((store) => store.clockOffset);
	const [now, setNow] = useState(() => Date.now());

	useEffect(() => {
		if (deadline === null || deadline === undefined) {
			return undefined;
		}

		setNow(Date.now());

		const timer = setInterval(() => setNow(Date.now()), TICK_MS);

		return () => clearInterval(timer);
	}, [deadline]);

	if (deadline === null || deadline === undefined) {
		return null;
	}

	return Math.max(0, Math.ceil((deadline - (now + clockOffset)) / 1000));
}
