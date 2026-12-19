import type { User } from '@/entities/session';
import { API_BASE_PATH, ApiResponse, http } from '@/shared/api';
import {
	CompleteGoogleSignupRequestDTO,
	completeGoogleSignupResponseDTOSchema,
} from './dto/complete-google-signup.dto';
import { toUser } from './mappers/user.mapper';

export const googleAuthApi = {
	getSignInUrl: () => `${API_BASE_PATH}/auth/google`,

	async completeSignup(dto: CompleteGoogleSignupRequestDTO): Promise<ApiResponse<User>> {
		const res = await http.post(
			'/auth/google/complete',
			completeGoogleSignupResponseDTOSchema,
			dto,
		);

		if (!res.success) {
			return res;
		}

		return { success: true, result: toUser(res.result) };
	},
};
