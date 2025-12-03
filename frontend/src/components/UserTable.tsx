import axios from "axios";
import { API } from "../config/api";
import { User, Role } from "../models/User";

export default function UserTable({
  users,
  roles,
  refresh
}: {
  users: User[];
  roles: Role[];
  refresh: () => void;
}) {
  const handleRoleChange = async (userId: string, roleId: string) => {
    await axios.put(`${API}/users/${userId}/role`, { roleId });
    refresh();
  };

  const deleteUser = async (id: string) => {
    await axios.delete(`${API}/users/${id}`);
    refresh();
  };

  return (
    <table className="w-full mt-6 border">
      <thead className="bg-gray-100">
        <tr>
          <th className="p-2">Name</th>
          <th>Email</th>
          <th>Status</th>
          <th>Role</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {users.map((u) => (
          <tr key={u._id} className="border-t">
            <td className="p-2">{u.name}</td>
            <td>{u.email}</td>
            <td>{u.status}</td>

            <td>
              <select
                value={u.role?._id || ""}
                onChange={(e) => handleRoleChange(u._id, e.target.value)}
                className="border px-2 py-1"
              >
                <option value="">Select Role</option>
                {roles.map((r) => (
                  <option key={r._id} value={r._id}>
                    {r.name}
                  </option>
                ))}
              </select>
            </td>

            <td>
              <button
                onClick={() => deleteUser(u._id)}
                className="text-red-500"
              >
                delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
