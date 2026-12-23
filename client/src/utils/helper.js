import axios from 'axios';
import { toast } from 'react-toastify';

const notify = (msg, flag) => toast(msg, { type: flag ? 'success' : 'error' });

const axiosClient = axios.create( 
  {
    baseURL: process.env.NEXT_PUBLIC_BASE_API_URL,
    withCredentials: true
  }
)

export { notify, axiosClient };