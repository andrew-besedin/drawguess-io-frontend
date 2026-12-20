import type { Guest } from '@/entities/session';
import type { GuestLoginResponseDTO } from '../dto/guest-login.dto';

export const toGuest = (dto: GuestLoginResponseDTO): Guest => ({
	kind: 'guest',
	id: dto.id,
	displayName: dto.displayName,
});
