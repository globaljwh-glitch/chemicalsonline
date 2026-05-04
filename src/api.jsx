import axios from 'axios';

export default axios.create({
  baseURL: 'https://admin.chemicalsonline.com/api', // Laravel API URL
  withCredentials: true,
});
