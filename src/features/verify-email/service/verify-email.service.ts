import { verifyEmailApi } from '../api/verify-email.api';
import { verifyEmailTokenSchema } from '../model/verify-email-token';

export type VerifyEmailServiceResult = { success: true } | { success: false; error: string };

export const verifyEmailService = {
	async verifyEmail(token: string | null): Promise<VerifyEmailServiceResult> {
		const parsed = verifyEmailTokenSchema.safeParse(token);

		if (!parsed.success) {
			return { success: false, error: 'INVALID_TOKEN' };
		}

		const res = await verifyEmailApi.verifyEmail({ token: parsed.data });

		if (!res.success) {
			return { success: false, error: res.error.code };
		}

		return { success: true };
	},
};
