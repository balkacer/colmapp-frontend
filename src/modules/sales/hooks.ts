import { useMutation } from '@tanstack/react-query';
import { queryKeys } from '../queryKeys';
import { http } from '../../lib/http';
import { queryClient } from '../../app/queryClient';

export const useCreateSale = () =>
  useMutation({
    mutationFn: (payload: any) => http.post('/sales', payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.sales });
    },
  });