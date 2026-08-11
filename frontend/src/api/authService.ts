import axiosInstance from './axios';


export const authService = {
  register: (data: any) => axiosInstance.post('/auth/register', data),
  login: (data: any) => axiosInstance.post('/auth/login', data),
  logout: () => axiosInstance.post('/auth/logout'),
  me: () => axiosInstance.get('/auth/me'),
  
  forgotPassword: (data: any) => axiosInstance.post('/auth/forgot-password', data),
  resetPassword: (data: any) => axiosInstance.post('/auth/reset-password', data),
  
  sendOtp: (type: string, identifier: string) => axiosInstance.post('/auth/otp/send', { type, [identifier.includes('@') ? 'email' : 'phone_number']: identifier }),
  verifyOtp: (data: any) => axiosInstance.post('/auth/otp/verify', data),
  
  verifyEmail: (token: string) => axiosInstance.post('/auth/email/verify', { token }),
  sendEmailVerification: () => axiosInstance.post('/auth/email/send-verification'),
  
  changePassword: (data: any) => axiosInstance.post('/auth/change-password', data),
};
