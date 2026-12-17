import { axiosClient } from '../../../api/axiosClient';
import type {
  RegisterPayload,
  LoginPayload,
  AuthResponse,
} from '../types/authentication.types';

export const registerUser = async (
  payload: RegisterPayload
): Promise<AuthResponse> => {
  const { data } = await axiosClient.post(
    'register',
    payload
  );
  return data;
};

export const loginUser = async (
  payload: LoginPayload
): Promise<AuthResponse> => {
  const { data } = await axiosClient.post(
    'login',
    payload
  );
  return data;
};