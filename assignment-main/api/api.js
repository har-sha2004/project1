import axios from 'axios';
import { Platform } from 'react-native';
import Constants from 'expo-constants';

// Prefer API_URL from Expo config (set via .env) so physical devices can hit your
// dev backend. Fall back to emulator-safe defaults for convenience.
const configuredApiUrl =
    Constants?.expoConfig?.extra?.apiUrl || Constants?.manifest?.extra?.apiUrl;

const API_URL =
    configuredApiUrl ||
    (Platform.OS === 'android' ? 'http://10.0.2.2:3000' : 'http://localhost:3000');

console.log('API_URL:', API_URL);

const api = axios.create({
    baseURL: API_URL,
    timeout: 10000,
});

export default api;
