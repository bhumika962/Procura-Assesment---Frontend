import { apiRequest } from "./api";

// GET all products for admin
export const getProducts = () => {
  return apiRequest("/products");
};

// GET single product for admin
export const getProductById = (id) => {
  return apiRequest(`/products/${id}`);
};

// CREATE product for admin
export const createProduct = (data) => {
  return apiRequest("/products", "POST", data);
};

// UPDATE product for admin
export const updateProduct = (id, data) => {
  return apiRequest(`/products/${id}`, "PUT", data);
};

// DELETE product for admin
export const deleteProduct = (id) => {
  return apiRequest(`/products/${id}`, "DELETE");
};