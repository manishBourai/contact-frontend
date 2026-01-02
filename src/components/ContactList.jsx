import { useEffect, useState } from "react";
import useContactStore from "../store/useContactStore";

export default function ContactList() {
  const {
    contacts,
    getContacts,
    removeContact,
    editContact,
    loading,
  } = useContactStore();

  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({
    name: "",
    email: "",
    phone: "",
  });

  useEffect(() => {
    getContacts();
  }, []);

  const startEdit = (contact) => {
    setEditingId(contact._id);
    setEditForm({
      name: contact.name,
      email: contact.email,
      phone: contact.phone,
    });
  };

  const saveEdit = async (id) => {
    await editContact(id, editForm);
    setEditingId(null);
    getContacts();
  };

  if (loading) {
    return <p className="text-center mt-6 text-gray-500">Loading...</p>;
  }

  return (
    <div className="mt-8">
      <table className="w-full border rounded-lg overflow-hidden">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-3 text-left">Name</th>
            <th className="p-3 text-left">Email</th>
            <th className="p-3 text-left">Phone</th>
            <th className="p-3 text-center">Actions</th>
          </tr>
        </thead>

        <tbody>
          {contacts.map((c) => (
            <tr key={c._id} className="border-t">
              {/* Name */}
              <td className="p-3">
                {editingId === c._id ? (
                  <input
                    className="border p-1 rounded w-full"
                    value={editForm.name}
                    onChange={(e) =>
                      setEditForm({ ...editForm, name: e.target.value })
                    }
                  />
                ) : (
                  c.name
                )}
              </td>

              {/* Email */}
              <td className="p-3">
                {editingId === c._id ? (
                  <input
                    className="border p-1 rounded w-full"
                    value={editForm.email}
                    onChange={(e) =>
                      setEditForm({ ...editForm, email: e.target.value })
                    }
                  />
                ) : (
                  c.email || "-"
                )}
              </td>

              {/* Phone */}
              <td className="p-3">
                {editingId === c._id ? (
                  <input
                    className="border p-1 rounded w-full"
                    value={editForm.phone}
                    onChange={(e) =>
                      setEditForm({ ...editForm, phone: e.target.value })
                    }
                  />
                ) : (
                  c.phone
                )}
              </td>

              {/* Actions */}
              <td className="p-3 text-center space-x-2">
                {editingId === c._id ? (
                  <>
                    <button
                      onClick={() => saveEdit(c._id)}
                      className="text-green-600 font-medium"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditingId(null)}
                      className="text-gray-500"
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => startEdit(c)}
                      className="text-blue-600 font-medium"
                    >
                      Edit
                    </button>
                    <button
                      onClick={async () => {
                        await removeContact(c._id);
                        getContacts();
                      }}
                      className="text-red-500 font-medium"
                    >
                      Delete
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
