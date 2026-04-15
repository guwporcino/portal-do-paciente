import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

export const get = async (path) => {
  const { data } = await axios.get(`${API_URL}${path}`);
  return data;
};

export const post = async (path, body) => {
  const { data } = await axios.post(`${API_URL}${path}`, body);
  return data;
};
