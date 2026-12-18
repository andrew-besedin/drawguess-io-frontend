import { ApiResponse, http } from '@/shared/api';
import type { User } from '../model/types';
import { getMeResponseDTOSchema } from './dto/get-me.dto';
import { toUser } from './mappers/user.mapper';

export const sessionApi = {
	async getMe(): Promise<ApiResponse<User>> {
		const res = await http.get('/auth/me', getMeResponseDTOSchema);

		if (!res.success) {
			return res;
		}

		return { success: true, result: toUser(res.result) };
	},
};
