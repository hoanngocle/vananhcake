type Query = string | string[] | undefined;
export function resolveMenuState(query: { page?: Query; category?: Query }) {
  const { page = '1', category } = query;
  if (typeof page !== 'string' || !/^[1-3]$/.test(page) ||
    (category !== undefined && (typeof category !== 'string' || !/^[1-5]$/.test(category)))) {
    return { status: 'invalid' as const, page: 1, categoryId: null };
  }
  return {
    status: Number(page) === 1 && category === undefined ? 'available' as const : 'unavailable' as const,
    page: Number(page), categoryId: category ?? null,
  };
}
