import { z } from 'zod';

const PASSWORD_MAX_BYTES = 72;

export const fitsPasswordBytes = (password: string) =>
	new TextEncoder().encode(password).length <= PASSWORD_MAX_BYTES;

export const emailSchema = z.string().trim().toLowerCase().pipe(z.email().max(254));

export const displayNameSchema = z
	.string()
	.trim()
	.min(2)
	.max(20)
	.regex(/^[\p{L}\p{N}_.-]+(?: [\p{L}\p{N}_.-]+)*$/u);

export const DISPLAY_NAME_HINT =
	'От 2 до 20 символов: буквы, цифры, «_», «.», «-» и одиночные пробелы';

export const passwordSchema = z.string().min(8).refine(fitsPasswordBytes);
