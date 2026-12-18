import axios from 'axios';
import type {
  RegisterPayload,
  LoginPayload,
  AuthResponse,
} from '../types/authentication.types';
import { axiosClient } from '../../../api/axiosClient';

export const registerUser = async (
  payload: RegisterPayload
): Promise<AuthResponse> => {
  try{
    const { data } = await axiosClient.post('register', payload );
    return data;
  }catch(error){
    if(axios.isAxiosError(error)){
      throw new Error(
        error.response?.data.message ?? "Registration Failed"
      )
    }

    throw error
  }
};

export const loginUser = async (
  payload: LoginPayload
): Promise<AuthResponse> => {
  try{  
    const { data } = await axiosClient.post('login', payload);
    return data;
  }catch(error){
    if(axios.isAxiosError(error)){
      throw new Error(error.response?.data.message ?? "Login Failed")
    }
    throw error;
  }

};