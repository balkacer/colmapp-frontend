export const queryKeys = {
  products: ['products'] as const,
  sales: ['sales'] as const,
  sale: (id: string) => ['sales', id] as const,
  reports: ['reports'] as const,
};