import type { Identity } from '../../model/types';
import type { GetMeResponseDTO } from '../dto/get-me.dto';

export const toIdentity = (dto: GetMeResponseDTO): Identity => {
	if (dto.type === 'USER') {
		return { kind: 'user', id: dto.id, email: dto.email, displayName: dto.displayName };
	}

	return { kind: 'guest', id: dto.id, displayName: dto.displayName };
};
