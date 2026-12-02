import axios from 'axios';
import { toast } from 'react-toastify';

const notify = (msg, flag) => toast(msg, { type: flag ? 'success' : 'error' });

const axiosClient = axios.create( 
  {
    baseURL: process.env.NEXT_PUBLIC_BASE_API_URL, // process.env.NEXT_PUBLIC_API_URL     http://localhost:5000/
    withCredentials: true
  }
)

export { notify, axiosClient };