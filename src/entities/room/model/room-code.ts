import { z } from 'zod';

export const roomCodeSchema = z
	.string()
	.trim()
	.toUpperCase()
	.regex(/^[A-Z0-9]{6}$/);
