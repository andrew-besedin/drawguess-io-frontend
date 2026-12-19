import { z } from 'zod';

export const verifyEmailTokenSchema = z
	.string()
	.length(43)
	.regex(/^[A-Za-z0-9_-]+$/);
