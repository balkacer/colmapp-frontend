export type User = {
  id: string;
  name: string;
  email: string;
  role: 'OWNER' | 'CASHIER';
};

export type Business = {
  id: string;
  name: string;
};

export type AuthResponse = {
  token: string;
  user: User;
  business: Business;
};