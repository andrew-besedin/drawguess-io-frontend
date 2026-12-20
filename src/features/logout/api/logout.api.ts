import { ApiResponse, http } from '@/shared/api';
import { LogoutResponseDTO, logoutResponseDTOSchema } from './dto/logout.dto';

export const logoutApi = {
	logout(): Promise<ApiResponse<LogoutResponseDTO>> {
		return http.post('/auth/logout', logoutResponseDTOSchema);
	},
};
