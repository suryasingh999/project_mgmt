import axios from "axios";
import { API } from "../config/api";

export default function AddUserModal({
  open,
  setOpen,
  refresh
}: {
  open: boolean;
  setOpen: (v: boolean) => void;
  refresh: () => void;
}) {
  const handleSubmit = async (e: any) => {
    e.preventDefault();
    const form = new FormData(e.target);

    await axios.post(`${API}/users`, {
      name: form.get("name"),
      email: form.get("email")
    });

    refresh();
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow w-96">
        <h2 className="text-xl font-semibold mb-4">Add User</h2>

        <input
          name="name"
          placeholder="Name"
          className="border p-2 w-full mb-3"
        />
        <input
          name="email"
          placeholder="Email"
          className="border p-2 w-full mb-3"
        />

        <button className="bg-blue-500 text-white px-4 py-2 rounded w-full">
          Add
        </button>
      </form>
    </div>
  );
}
