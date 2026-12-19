import type { User } from '@/entities/session';
import { ApiResponse, http } from '@/shared/api';
import { LoginRequestDTO, loginResponseDTOSchema } from './dto/login.dto';
import { toUser } from './mappers/user.mapper';

export const loginApi = {
	async login(dto: LoginRequestDTO): Promise<ApiResponse<User>> {
		const res = await http.post('/auth/login', loginResponseDTOSchema, dto);

		if (!res.success) {
			return res;
		}

		return { success: true, result: toUser(res.result) };
	},
};
