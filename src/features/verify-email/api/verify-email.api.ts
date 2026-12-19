import { ApiResponse, http } from '@/shared/api';
import {
	VerifyEmailRequestDTO,
	VerifyEmailResponseDTO,
	verifyEmailResponseDTOSchema,
} from './dto/verify-email.dto';

export const verifyEmailApi = {
	verifyEmail(dto: VerifyEmailRequestDTO): Promise<ApiResponse<VerifyEmailResponseDTO>> {
		return http.post('/auth/verify-email', verifyEmailResponseDTOSchema, dto);
	},
};
