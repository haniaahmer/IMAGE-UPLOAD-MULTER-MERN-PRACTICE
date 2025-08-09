// src/services/productApi.js
import axios from 'axios';

const API_URL = 'http://localhost:8000/api';

// 📌 Get all products
export const getProducts = async () => {
  const res = await axios.get(`${API_URL}/products`);
  return res.data;
};

// 📌 Upload product
export const uploadProduct = async (formData) => {
  const res = await axios.post(`${API_URL}/products`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return res.data;
};
