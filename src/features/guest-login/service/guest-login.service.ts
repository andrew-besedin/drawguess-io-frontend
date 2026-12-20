import { displayNameSchema, Guest } from '@/entities/session';
import { guestLoginApi } from '../api/guest-login.api';

export type GuestLoginServiceResult =
	{ success: true; data: Guest } | { success: false; error: string };

export const guestLoginService = {
	async login(displayName: string): Promise<GuestLoginServiceResult> {
		const parsed = displayNameSchema.safeParse(displayName);

		if (!parsed.success) {
			return { success: false, error: 'INVALID_DISPLAY_NAME' };
		}

		const res = await guestLoginApi.login({ displayName: parsed.data });

		if (!res.success) {
			return { success: false, error: res.error.code };
		}

		return { success: true, data: res.result };
	},
};
