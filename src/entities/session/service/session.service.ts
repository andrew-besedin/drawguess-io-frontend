import { sessionApi } from '../api/session.api';
import type { Identity } from '../model/types';

export type GetSessionServiceResult =
	{ success: true; data: Identity | null } | { success: false; error: string };

export const sessionService = {
	async getSession(): Promise<GetSessionServiceResult> {
		const res = await sessionApi.getMe();

		if (res.success) {
			return { success: true, data: res.result };
		}

		if (res.error.code === 'UNAUTHORIZED') {
			return { success: true, data: null };
		}

		return { success: false, error: res.error.code };
	},
};
