export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

export interface LoginResponse {
  token: string;
  user: User;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  company_name?: string;
  phone?: string;
}

export interface LoginData {
  email: string;
  password: string;
}