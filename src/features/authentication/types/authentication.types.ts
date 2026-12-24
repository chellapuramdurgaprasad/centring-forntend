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

export type AuthContextType = {
  isLoggedIn: boolean,
  user: any,
  login: ({isLoggedIn, user}: { isLoggedIn: boolean, user: any}) => void,
  logout: () => void,
  isLoading: boolean
}

export type StateAndDistrictsResponse = {
  id: string;
  stateName: string;
  districts: string[]
}