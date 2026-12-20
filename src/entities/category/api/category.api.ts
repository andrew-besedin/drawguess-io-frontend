import { ApiResponse, http } from '@/shared/api';
import type { Category } from '../model/types';
import { getCategoriesResponseDTOSchema } from './dto/get-categories.dto';
import { toCategories } from './mappers/category.mapper';

export const categoryApi = {
	async getAll(): Promise<ApiResponse<Category[]>> {
		const res = await http.get('/categories', getCategoriesResponseDTOSchema);

		if (!res.success) {
			return res;
		}

		return { success: true, result: toCategories(res.result) };
	},
};
