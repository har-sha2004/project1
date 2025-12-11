import axios from 'axios';
import Constants from 'expo-constants';

const API_BASE = Constants.manifest.extra.apiUrl;

export default axios.create({
  baseURL: API_BASE
});

