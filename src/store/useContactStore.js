import { create } from "zustand";
import {
  fetchContacts,
  addContact,
  deleteContact,
  updateContact,
} from "../services/api";

const useContactStore = create((set) => ({
  contacts: [],
  loading: false,

  getContacts: async () => {
    set({ loading: true });
    const { data } = await fetchContacts();
    set({ contacts: data, loading: false });
  },

  createContact: async (contact) => {
    await addContact(contact);
  },

  removeContact: async (id) => {
    await deleteContact(id);
  },

  editContact: async (id, updatedData) => {
    await updateContact(id, updatedData);
  },
}));

export default useContactStore;
