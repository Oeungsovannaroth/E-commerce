export interface Role {
  _id: string;
  name: string;
  slug: string;
  permissions?: Permission[];
}

export interface Permission {
  _id: string;
  name: string;
  slug: string;
}

export interface User {
  _id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone_number?: string;
  status: string;
  email_verified_at?: string;
  roles?: Role[];
}

export interface AuthResponse {
  message: string;
  access_token?: string;
  token_type?: string;
  user?: User;
}
