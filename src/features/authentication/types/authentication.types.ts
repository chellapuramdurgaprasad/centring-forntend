export interface RegisterPayload {
  businessName: string;
  unionName: string;
  firstName: string;
  lastName: string;
  mobile: string;
  email?: string;
  password: string;
  state: string;
  district: string;
  address: string;
}

export interface LoginPayload {
  mobileNumber: string;
  password: string;
}

export interface AuthResponse {
  message?: string;
//   user?: AuthUser;
  user?: any;
  accessToken?: string;
  refreshToken?: string;
}