import { useState } from "react";
import useAuthStore from "../store/useAuthStore";

export default function Auth() {
  const { login, register } = useAuthStore();
  const [isRegister, setIsRegister] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const submitHandler = async (e) => {
    e.preventDefault();

    if (isRegister) {
      await register(form);
      setIsRegister(false); // go back to login
    } else {
      await login(form);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-sm bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-semibold text-blue-700 text-center mb-4">
          {isRegister ? "Register" : "Login"}
        </h2>

        <form onSubmit={submitHandler} className="space-y-3">
          {isRegister && (
            <input
              placeholder="Name"
              className="w-full border p-2 rounded"
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
              required
            />
          )}

          <input
            type="email"
            placeholder="Email"
            className="w-full border p-2 rounded"
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
            required
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full border p-2 rounded"
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
            required
          />

          <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
            {isRegister ? "Create Account" : "Login"}
          </button>
        </form>

        {/* Toggle */}
        <p className="text-sm text-center mt-4 text-gray-600">
          {isRegister ? "Already have an account?" : "New here?"}{" "}
          <button
            onClick={() => setIsRegister(!isRegister)}
            className="text-blue-600 font-medium"
          >
            {isRegister ? "Login" : "Register"}
          </button>
        </p>
      </div>
    </div>
  );
}
