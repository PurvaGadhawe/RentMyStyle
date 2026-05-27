import axios from "axios";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || "http://localhost:8080/api";

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add a request interceptor to attach the token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token"); // Assuming you store the JWT as 'token'
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Authentication
export const loginUser = async (email, password) => {
  const response = await api.post("/auth/login", { email, password });
  return response.data;
};

export const registerUser = async (userData) => {
  const response = await api.post("/users", userData);
  return response.data;
};

export const updateProfile = async (userId, phone, address) => {
  const response = await api.put(`/users/${userId}/profile?phone=${phone}&address=${address}`);
  return response.data;
};

// Products
export const getProducts = async () => {
  const response = await api.get("/products");
  return response.data;
};

export const searchProducts = async (category) => {
  const response = await api.get(`/products/search?category=${category}`);
  return response.data;
};

export const getProductById = async (id) => {
  const response = await api.get(`/products/${id}`);
  return response.data;
};

// Add Product (Multipart)
export const addProduct = async (ownerId, formData) => {
  // We let the browser set Content-Type to multipart/form-data
  const response = await api.post(`/products/add/${ownerId}`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
};

// Cart
export const addToCart = async (userId, productId) => {
  const response = await api.post(`/cart/add?userId=${userId}&productId=${productId}`);
  return response.data;
};

export const getCart = async (userId) => {
  const response = await api.get(`/cart/${userId}`);
  return response.data;
};

export const removeFromCart = async (cartId) => {
  const response = await api.delete(`/cart/${cartId}`);
  return response.data;
};

// Wishlist
export const toggleWishlist = async (userId, productId) => {
  const response = await api.post(`/wishlist/toggle?userId=${userId}&productId=${productId}`);
  return response.data;
};

export const getWishlist = async (userId) => {
  const response = await api.get(`/wishlist/${userId}`);
  return response.data;
};

// Orders
export const createOrder = async (orderData) => {
  const response = await api.post("/orders", orderData);
  return response.data;
};

export const getOrders = async (userId) => {
  const response = userId ? await api.get(`/orders/user/${userId}`) : await api.get("/orders");
  return response.data;
};

// Transactions
export const processPayment = async (transactionData) => {
  const response = await api.post("/transactions/pay", transactionData);
  return response.data;
};

export const verifyTransaction = async (verificationData) => {
  const response = await api.post("/transactions/verify", verificationData);
  return response.data;
};

export const deleteOrder = async (orderId) => {
  const response = await api.delete(`/orders/${orderId}`);
  return response.data;
};

export default api;
