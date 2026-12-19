import { displayNameSchema, User } from '@/entities/session';
import { googleAuthApi } from '../api/google-auth.api';

export type CompleteGoogleSignupServiceResult =
	{ success: true; data: User } | { success: false; error: string };

export const googleAuthService = {
	async completeSignup(displayName: string): Promise<CompleteGoogleSignupServiceResult> {
		const parsed = displayNameSchema.safeParse(displayName);

		if (!parsed.success) {
			return { success: false, error: 'INVALID_DISPLAY_NAME' };
		}

		const res = await googleAuthApi.completeSignup({ displayName: parsed.data });

		if (!res.success) {
			return { success: false, error: res.error.code };
		}

		return { success: true, data: res.result };
	},
};
