import { API_BASE_PATH } from '@/shared/api';

export const googleAuthApi = {
	getSignInUrl: () => `${API_BASE_PATH}/auth/google`,
};
