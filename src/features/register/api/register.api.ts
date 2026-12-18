import type { User } from '@/entities/session';
import { ApiResponse, http } from '@/shared/api';
import { RegisterRequestDTO, registerResponseDTOSchema } from './dto/register.dto';
import { toUser } from './mappers/user.mapper';

export const registerApi = {
	async register(dto: RegisterRequestDTO): Promise<ApiResponse<User>> {
		const res = await http.post('/auth/register', registerResponseDTOSchema, dto);

		if (!res.success) {
			return res;
		}

		return { success: true, result: toUser(res.result) };
	},
};
