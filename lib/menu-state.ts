type Query = string | string[] | undefined;
export type MenuState = { status: 'available' | 'unavailable' | 'invalid'; page: number | null; categoryId: string | null };
export function resolveMenuState(query: { page?: Query; category?: Query; categoryId?: Query }): MenuState {
  const { page = '1' } = query;
  const category = query.categoryId ?? query.category;
  if (typeof page !== 'string' || !/^[1-3]$/.test(page) ||
    (category !== undefined && (typeof category !== 'string' || !/^[1-5]$/.test(category))) ||
    (query.category !== undefined && query.categoryId !== undefined && query.category !== query.categoryId)) {
    return { status: 'invalid', page: null, categoryId: null };
  }
  return {
    status: Number(page) === 1 && category === undefined ? 'available' : 'unavailable',
    page: Number(page), categoryId: category ?? null,
  };
}
