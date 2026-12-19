import { ApiResponse, http } from '@/shared/api';
import {
	ConfirmPasswordResetRequestDTO,
	ConfirmPasswordResetResponseDTO,
	confirmPasswordResetResponseDTOSchema,
} from './dto/confirm-password-reset.dto';
import {
	RequestPasswordResetRequestDTO,
	RequestPasswordResetResponseDTO,
	requestPasswordResetResponseDTOSchema,
} from './dto/request-password-reset.dto';

export const passwordResetApi = {
	request(
		dto: RequestPasswordResetRequestDTO,
	): Promise<ApiResponse<RequestPasswordResetResponseDTO>> {
		return http.post(
			'/auth/password-reset/request',
			requestPasswordResetResponseDTOSchema,
			dto,
		);
	},

	confirm(
		dto: ConfirmPasswordResetRequestDTO,
	): Promise<ApiResponse<ConfirmPasswordResetResponseDTO>> {
		return http.post(
			'/auth/password-reset/confirm',
			confirmPasswordResetResponseDTOSchema,
			dto,
		);
	},
};
