import { useEffect, useState } from "react";
import axios from "axios";
import { API } from "../config/api";
import { User, Role } from "../models/User";
import UserTable from "../components/UserTable";
import AddUserModal from "../components/AddUserModal";

export default function UserManagement() {
  const [users, setUsers] = useState<User[]>([]);
  const [roles, setRoles] = useState<Role[]>([]);
  const [open, setOpen] = useState(false);

  const fetchUsers = async () => {
    const res = await axios.get(`${API}/users`);
    setUsers(res.data);
  };

  const fetchRoles = async () => {
    const res = await axios.get(`${API}/roles`);
    setRoles(res.data);
  };

  useEffect(() => {
    fetchUsers();
    fetchRoles();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-semibold mb-4">User Management</h1>

      <button
        className="bg-blue-500 text-white px-4 py-2 rounded"
        onClick={() => setOpen(true)}
      >
        Add User
      </button>

      <UserTable users={users} roles={roles} refresh={fetchUsers} />

      <AddUserModal open={open} setOpen={setOpen} refresh={fetchUsers} />
    </div>
  );
}
