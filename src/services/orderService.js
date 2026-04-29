import { apiRequest } from "./api";

// GET all orders of customer
export const getOrders = () => {
  return apiRequest("/orders");
};

// CREATE order from customers
export const createOrder = (data) => {
  return apiRequest("/orders", "POST", data);
};