import type { User } from '@/entities/session';
import { registerApi } from '../api/register.api';
import {
	REGISTER_FIELD_ERROR_CODES,
	RegisterField,
	RegisterForm,
	registerFormSchema,
} from '../model/register-form';

export type RegisterServiceResult =
	{ success: true; data: User } | { success: false; error: string[] };

export const registerService = {
	async register(form: RegisterForm): Promise<RegisterServiceResult> {
		const parsed = registerFormSchema.safeParse(form);

		if (!parsed.success) {
			const fields = new Set(
				parsed.error.issues.map((issue) => issue.path[0] as RegisterField),
			);

			return {
				success: false,
				error: [...fields].map((field) => REGISTER_FIELD_ERROR_CODES[field]),
			};
		}

		const res = await registerApi.register(parsed.data);

		if (!res.success) {
			return { success: false, error: [res.error.code] };
		}

		return { success: true, data: res.result };
	},
};
