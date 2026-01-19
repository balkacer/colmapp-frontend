import { useQuery } from '@tanstack/react-query';
import { getProducts } from './service';
import { queryKeys } from '../queryKeys';

export const useProducts = () =>
  useQuery({
    queryKey: queryKeys.products,
    queryFn: getProducts,
  });