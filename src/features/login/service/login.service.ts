import type { User } from '@/entities/session';
import { loginApi } from '../api/login.api';
import {
	LOGIN_FIELD_ERROR_CODES,
	LoginField,
	LoginForm,
	loginFormSchema,
} from '../model/login-form';

export type LoginServiceResult =
	{ success: true; data: User } | { success: false; error: string[] };

export const loginService = {
	async login(form: LoginForm): Promise<LoginServiceResult> {
		const parsed = loginFormSchema.safeParse(form);

		if (!parsed.success) {
			const fields = new Set(parsed.error.issues.map((issue) => issue.path[0] as LoginField));

			return {
				success: false,
				error: [...fields].map((field) => LOGIN_FIELD_ERROR_CODES[field]),
			};
		}

		const res = await loginApi.login(parsed.data);

		if (!res.success) {
			return { success: false, error: [res.error.code] };
		}

		return { success: true, data: res.result };
	},
};
