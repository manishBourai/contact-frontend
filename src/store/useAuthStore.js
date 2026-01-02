import { create } from "zustand";
import { loginUser, registerUser, logoutUser } from "../services/api";

const useAuthStore = create((set) => ({
  user: null,

  login: async (data) => {
    const res = await loginUser(data);
    set({ user: res.data.user });
  },

  register: async (data) => {
    await registerUser(data);
  },

  logout: async () => {
    await logoutUser();
    set({ user: null });
  },
}));

export default useAuthStore;
