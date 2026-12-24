import axios from 'axios';
import type {
  RegisterPayload,
  LoginPayload,
  AuthResponse,
  StateAndDistrictsResponse,
} from '../types/authentication.types';
import { axiosClient } from '../../../api/axiosClient';
import { API_ENDPOINTS } from '../../../api/enpoints';

export const registerUser = async (
  payload: RegisterPayload
): Promise<AuthResponse> => {
  try{
    const { data } = await axiosClient.post(API_ENDPOINTS.REGISTER, payload );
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
    const { data } = await axiosClient.post(API_ENDPOINTS.LOGIN, payload);
    return data;
  }catch(error){
    if(axios.isAxiosError(error)){
      throw new Error(error.response?.data.message ?? "Login Failed")
    }
    throw error;
  }

};

export const getStatesAndDistricts = async (): Promise<StateAndDistrictsResponse[]> => {
  try{
    const { data } = await axiosClient.get(API_ENDPOINTS.STATES_AND_DISTRICTS);
    return data;
  }catch(e){
    throw e;
  }
}

export const refresh = async () => {
  try{
    const { data } = await axiosClient.get(API_ENDPOINTS.REFRESH);
    return data;
  }catch(e){
    throw e;
  }
}