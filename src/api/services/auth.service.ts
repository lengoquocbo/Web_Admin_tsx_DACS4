import  axios from '../config/axios.config';
import type { LoginResponse } from '../types/auth.types';

export const authService = {
  login(username: string, password: string) {
    return axios.post<LoginResponse>('/account/login', {
      username,
      password,
    });
  },
  
};
