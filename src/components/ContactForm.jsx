import { useState } from "react";
import useContactStore from "../store/useContactStore";

export default function ContactForm() {
  const { createContact, getContacts } = useContactStore();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [success, setSuccess] = useState(false);

  const isEmailValid =
    !form.email || /\S+@\S+\.\S+/.test(form.email);

  const isValid =
    form.name.trim() !== "" &&
    form.phone.trim() !== "" &&
    isEmailValid;

  const submitHandler = async (e) => {
    e.preventDefault();

    await createContact(form);
    await getContacts();

    setForm({ name: "", email: "", phone: "", message: "" });
    setSuccess(true);

    setTimeout(() => setSuccess(false), 2000);
  };

  return (
    <div className="max-w-xl mx-auto bg-white shadow rounded p-6">
      <h2 className="text-xl font-semibold mb-4">Contact Us</h2>

      <form onSubmit={submitHandler} className="space-y-4">
        <input
          placeholder="Name *"
          className="w-full border p-2 rounded"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <input
          placeholder="Email"
          className={`w-full border p-2 rounded ${
            !isEmailValid && "border-red-500"
          }`}
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <input
          placeholder="Phone *"
          className="w-full border p-2 rounded"
          value={form.phone}
          onChange={(e) =>
            setForm({ ...form, phone: e.target.value })
          }
        />

        <textarea
          placeholder="Message"
          className="w-full border p-2 rounded"
          value={form.message}
          onChange={(e) =>
            setForm({ ...form, message: e.target.value })
          }
        />

        <button
          disabled={!isValid}
          className={`w-full py-2 rounded text-white
            ${
              isValid
                ? "bg-blue-600 hover:bg-blue-700"
                : "bg-gray-400 cursor-not-allowed"
            }
          `}
        >
          Submit
        </button>

        {success && (
          <p className="text-green-600 text-sm text-center">
            ✅ Contact added successfully
          </p>
        )}
      </form>
    </div>
  );
}
