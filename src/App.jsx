import { useEffect, useState } from "react";
import { fetchContacts } from "./services/api";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";
import useAuthStore from "./store/useAuthStore";
import Login from "./components/Login";
function App() {
  const [contacts, setContacts] = useState([]);

  const loadContacts = async () => {
    const { data } = await fetchContacts();
    setContacts(data);
  };

  useEffect(() => {
    loadContacts();
  }, []);
  const { user } = useAuthStore();

  if (!user) return <Login />;

  return (
    <div className="min-h-screen bg-gradient-to-brfrom-blue-50 to-gray-100">
      <div className="max-w-4xl mx-auto p-4">
        {/* Header */}
        <h1 className="text-3xl font-bold text-blue-700 mb-6 text-center">
          Contact Manager
        </h1>

        {/* Form Section */}
        <div className="bg-white border-l-4 border-blue-500 rounded-lg shadow-md p-5 mb-8">
          <ContactForm refresh={loadContacts} />
        </div>

        {/* List Section */}
        <div className="bg-white border-l-4 border-green-500 rounded-lg shadow-md p-5">
          <h2 className="text-lg font-semibold text-green-700 mb-4">
            Saved Contacts
          </h2>
          <ContactList contacts={contacts} />
        </div>
      </div>
    </div>
  );
}

export default App;
