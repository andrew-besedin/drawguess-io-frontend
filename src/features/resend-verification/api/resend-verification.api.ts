import { ApiResponse, http } from '@/shared/api';
import {
	ResendVerificationRequestDTO,
	ResendVerificationResponseDTO,
	resendVerificationResponseDTOSchema,
} from './dto/resend-verification.dto';

export const resendVerificationApi = {
	resend(dto: ResendVerificationRequestDTO): Promise<ApiResponse<ResendVerificationResponseDTO>> {
		return http.post('/auth/resend-verification', resendVerificationResponseDTOSchema, dto);
	},
};
