import axios from 'axios';
import * as SecureStore from 'expo-secure-store';

// Pode ser injetado via .env usando EXPO_PUBLIC_API_URL no Expo
// Exemplo no terminal: EXPO_PUBLIC_API_URL=https://<seu-ngrok-url>.ngrok-free.app/api npx expo start
const BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'http://10.0.2.2:8080/api';

export const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to attach JWT token
apiClient.interceptors.request.use(
  async (config) => {
    try {
      const token = await SecureStore.getItemAsync('locar_jwt');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (error) {
      console.error('Error reading token from SecureStore', error);
    }
    return config;
  },
  (error) => Promise.reject(error)
);
