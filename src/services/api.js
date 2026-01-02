import axios from "axios";

const API = axios.create({
  baseURL: "https://contact-backend-sigma.vercel.app/api",
  withCredentials: true,
});

export const addContact = (data) => API.post("/contacts", data);
export const fetchContacts = () => API.get("/contacts");
export const deleteContact = (id) => API.delete(`/contacts/${id}`);
export const updateContact = (id, data) =>API.put(`/contacts/${id}`, data);
export const registerUser = (data) =>
  API.post("/auth/register", data);

export const loginUser = (data) =>
  API.post("/auth/login", data);
export const logoutUser = () =>
  API.post("/auth/logout");
