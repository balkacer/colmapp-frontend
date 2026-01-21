import { http } from '../../lib/http';
import type { AuthResponse } from './types';

const authEndpoint = '/api/auth';

export const login = async (
  email: string,
  password: string
): Promise<AuthResponse> => {
  const { data: { data } } = await http.post(`${authEndpoint}/login`, {
    email,
    password,
  });

  return data
};