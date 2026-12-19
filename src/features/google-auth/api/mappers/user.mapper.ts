import type { User } from '@/entities/session';
import type { CompleteGoogleSignupResponseDTO } from '../dto/complete-google-signup.dto';

export const toUser = (dto: CompleteGoogleSignupResponseDTO): User => ({
	kind: 'user',
	id: dto.id,
	email: dto.email,
	displayName: dto.displayName,
});
