import { ApiResponse, http } from '@/shared/api';
import type { Identity } from '../model/types';
import { getMeResponseDTOSchema } from './dto/get-me.dto';
import { toIdentity } from './mappers/identity.mapper';

export const sessionApi = {
	async getMe(): Promise<ApiResponse<Identity>> {
		const res = await http.get('/auth/me', getMeResponseDTOSchema);

		if (!res.success) {
			return res;
		}

		return { success: true, result: toIdentity(res.result) };
	},
};
