import { http } from '../../lib/http';
import type { AuthResponse } from './types';

// export const login = async (
//   email: string,
//   password: string
// ): Promise<AuthResponse> => {
//   const { data } = await http.post('/auth/login', {
//     email,
//     password,
//   });
//   return data;
// };

// src/modules/auth/service.ts (temporal)
export const login = async () => {
  return new Promise((resolve) =>
    setTimeout(
      () =>
        resolve({
          token: 'fake-token',
          user: {
            id: '1',
            name: 'Enmanuel',
            email: 'admin@frekao.com',
            role: 'OWNER',
          },
          business: {
            id: '1',
            name: 'Frekao',
          },
        }),
      800
    )
  );
};