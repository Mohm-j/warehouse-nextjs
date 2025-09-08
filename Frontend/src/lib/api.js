import axios from "axios";
import { toast } from "react-toastify";

const API = axios.create({
  baseURL: "http://localhost:3000",
});

const isTokenExpired = (token) => {
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload.exp * 1000 < Date.now();
  } catch {
    return true;
  }
};

API.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("token");
    if (token) {
      if (isTokenExpired(token)) {
        toast.error("Session expired", { autoClose: 3000 });
        setTimeout(() => {
          localStorage.removeItem("token");
          window.location.href = "/auth";
        }, 3000);
        return Promise.reject(new Error("Token expired"));
      }
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

export const registerUser = async (userData) => {
  const { data } = await API.post("/auth/register", userData);
  return data;
};

export const loginUser = async (userData) => {
  const { data } = await API.post("/auth/login", userData);
  return data;
};

export const addProduct = async (productData) => {
  const { data } = await API.post("/products", productData);
  return data;
};
export const getAllProducts = async () => {
  const res = await API.get(`/products`);
  return res.data;
};

export const getProducts = async (page, name = "") => {
  const res = await API.get(`/products?page=${page}&limit=5&name=${name}`);
  return res.data;
};

export const getProductById = async (id) => {
  const res = await API.get(`/products/${id}`);
  return res.data;
};

export const updateProduct = async (id, productData) => {
  const { data } = await API.put(`/products/${id}`, productData);
  return data;
};

export const deleteProduct = async (id) => {
  const { data } = await API.delete(`/products/${id}`);
  return data;
};

export default API;
