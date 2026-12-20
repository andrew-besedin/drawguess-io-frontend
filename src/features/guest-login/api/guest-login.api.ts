import type { Guest } from '@/entities/session';
import { ApiResponse, http } from '@/shared/api';
import { GuestLoginRequestDTO, guestLoginResponseDTOSchema } from './dto/guest-login.dto';
import { toGuest } from './mappers/guest.mapper';

export const guestLoginApi = {
	async login(dto: GuestLoginRequestDTO): Promise<ApiResponse<Guest>> {
		const res = await http.post('/auth/guest', guestLoginResponseDTOSchema, dto);

		if (!res.success) {
			return res;
		}

		return { success: true, result: toGuest(res.result) };
	},
};
