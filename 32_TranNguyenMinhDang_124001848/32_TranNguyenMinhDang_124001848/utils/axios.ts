import axios from 'axios';
 
const axiosInstance = axios.create({
  baseURL: 'https://69e0322829c070e6597b2ad9.mockapi.io/',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});
 
export default axiosInstance;
