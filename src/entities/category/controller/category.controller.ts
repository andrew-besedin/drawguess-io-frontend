import { useQuery } from '@tanstack/react-query';
import { getErrorMessage } from '@/shared/lib';
import { categoryApi } from '../api/category.api';
import type { Category } from '../model/types';

export type CategoriesControllerDTO =
	{ status: 'ready'; categories: Category[] } | { status: 'error'; message: string };

export async function getCategoriesController(): Promise<CategoriesControllerDTO> {
	const res = await categoryApi.getAll();

	if (!res.success) {
		return { status: 'error', message: getErrorMessage(res.error.code) };
	}

	return { status: 'ready', categories: res.result };
}

export function useCategories() {
	return useQuery({
		queryKey: ['categories'],
		queryFn: getCategoriesController,
		staleTime: Infinity,
	});
}
