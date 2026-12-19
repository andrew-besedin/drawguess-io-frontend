import { emailSchema } from '@/entities/session';
import { resendVerificationApi } from '../api/resend-verification.api';

export type ResendVerificationServiceResult =
	{ success: true; data: string } | { success: false; error: string };

export const resendVerificationService = {
	async resend(email: string): Promise<ResendVerificationServiceResult> {
		const parsed = emailSchema.safeParse(email);

		if (!parsed.success) {
			return { success: false, error: 'INVALID_EMAIL' };
		}

		const res = await resendVerificationApi.resend({ email: parsed.data });

		if (!res.success) {
			return { success: false, error: res.error.code };
		}

		return { success: true, data: parsed.data };
	},
};
