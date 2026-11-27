import { useEffect, useState } from 'react';
import type { FC, FormEvent } from 'react';
import {
  Plus,
  Trash2,
  CheckCircle2,
  XCircle,
  X,
} from 'lucide-react';
import {
  getAdminUsers,
  createAdminUser,
  updateAdminUser,
  deleteAdminUser,
} from '../../services/api';
import type { User, UserRole } from '../../types';

export const AdminUsersPage: FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'EDITOR' as UserRole,
  });
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const fetchUsers = () => {
    setLoading(true);
    getAdminUsers()
      .then((data) => setUsers(data))
      .catch((err) => console.error('Failed to load users:', err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const openCreateModal = () => {
    setFormData({
      name: '',
      email: '',
      password: '',
      role: 'EDITOR',
    });
    setErrorMsg('');
    setModalOpen(true);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setErrorMsg('');

    try {
      const created = await createAdminUser(formData);
      setUsers((prev) => [...prev, created]);
      setModalOpen(false);
    } catch (err: any) {
      setErrorMsg(err.response?.data?.message || 'Failed to create staff user.');
    } finally {
      setSaving(false);
    }
  };

  const handleRoleChange = async (userId: string, newRole: UserRole) => {
    try {
      const updated = await updateAdminUser(userId, { role: newRole });
      setUsers((prev) => prev.map((u) => (u.id === userId ? updated : u)));
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to change user role.');
    }
  };

  const handleToggleActive = async (userId: string, currentStatus: boolean) => {
    if (!confirm(`Are you sure you want to ${currentStatus ? 'deactivate' : 'activate'} this user?`))
      return;
    try {
      const updated = await updateAdminUser(userId, { isActive: !currentStatus });
      setUsers((prev) => prev.map((u) => (u.id === userId ? updated : u)));
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to toggle user status.');
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to permanently delete user '${name}'?`)) return;
    try {
      await deleteAdminUser(id);
      setUsers((prev) => prev.filter((u) => u.id !== id));
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to delete user.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-800 pb-5">
        <div>
          <span className="text-amber-500 text-[11px] font-bold uppercase tracking-widest">
            Identity & Access Management
          </span>
          <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white mt-1">
            Staff & Estimator Accounts
          </h1>
        </div>

        <button
          onClick={openCreateModal}
          className="btn-ecs-primary text-xs uppercase tracking-wider py-2.5 px-4 font-bold flex items-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add Staff User
        </button>
      </div>

      {/* Users Table */}
      <div className="bg-[#1a1614] border border-[#2e2621] overflow-hidden">
        {loading ? (
          <div className="py-16 text-center text-xs uppercase tracking-widest text-neutral-400 font-bold">
            Loading Staff Users...
          </div>
        ) : users.length === 0 ? (
          <div className="py-16 text-center text-neutral-400 text-sm">
            No users found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-neutral-800 bg-[#161210] text-neutral-400 font-bold uppercase tracking-wider text-[11px]">
                  <th className="py-3 px-4">Staff Member</th>
                  <th className="py-3 px-4">Email</th>
                  <th className="py-3 px-4">Security Role</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-800/60">
                {users.map((u) => (
                  <tr key={u.id} className="hover:bg-neutral-800/40 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-full bg-amber-500 text-black flex items-center justify-center font-bold text-[11px]">
                          {u.name.slice(0, 2).toUpperCase()}
                        </div>
                        <span className="font-bold text-white text-sm">{u.name}</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-neutral-300">{u.email}</td>
                    <td className="py-3.5 px-4">
                      <select
                        value={u.role}
                        onChange={(e) => handleRoleChange(u.id, e.target.value as UserRole)}
                        className="bg-[#14100e] border border-neutral-700 text-xs font-mono px-2 py-1 text-white focus:outline-none focus:border-amber-500"
                      >
                        <option value="SUPER_ADMIN">SUPER_ADMIN</option>
                        <option value="ADMIN">ADMIN</option>
                        <option value="EDITOR">EDITOR</option>
                      </select>
                    </td>
                    <td className="py-3.5 px-4">
                      {u.isActive ? (
                        <span className="text-emerald-400 font-bold flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Active
                        </span>
                      ) : (
                        <span className="text-red-400 font-bold flex items-center gap-1">
                          <XCircle className="w-3.5 h-3.5" /> Inactive
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-right space-x-2">
                      <button
                        onClick={() => handleToggleActive(u.id, u.isActive)}
                        className="px-2 py-1 bg-[#251e1b] hover:bg-neutral-700 text-[10px] font-bold uppercase tracking-wider text-neutral-300 border border-neutral-700 cursor-pointer"
                      >
                        {u.isActive ? 'Deactivate' : 'Activate'}
                      </button>
                      <button
                        onClick={() => handleDelete(u.id, u.name)}
                        className="p-1 text-neutral-500 hover:text-red-400 transition-colors cursor-pointer"
                        title="Delete user"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* User Create Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-[#1a1614] border border-[#382d27] w-full max-w-md p-6 sm:p-8 space-y-6 shadow-2xl relative">
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-5 right-5 text-neutral-400 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <span className="text-amber-500 text-[10px] font-bold uppercase tracking-widest">
                New Staff Credentials
              </span>
              <h2 className="text-xl sm:text-2xl font-black uppercase text-white mt-1">
                Add Team User
              </h2>
            </div>

            {errorMsg && (
              <div className="bg-red-950/80 border border-red-800 p-3 text-xs text-red-200">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. David Ross"
                  className="w-full bg-[#120f0e] border border-neutral-700 px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="david@ecsexcavation.com"
                  className="w-full bg-[#120f0e] border border-neutral-700 px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1">
                  Initial Password *
                </label>
                <input
                  type="password"
                  required
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  placeholder="Minimum 8 characters..."
                  className="w-full bg-[#120f0e] border border-neutral-700 px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1">
                  Role Assignment
                </label>
                <select
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value as UserRole })}
                  className="w-full bg-[#120f0e] border border-neutral-700 px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                >
                  <option value="EDITOR">EDITOR (Manage Services, Projects, Equipment)</option>
                  <option value="ADMIN">ADMIN (Full Content & Settings Access)</option>
                  <option value="SUPER_ADMIN">SUPER_ADMIN (Complete System Access)</option>
                </select>
              </div>

              <div className="pt-4 flex justify-end gap-3 border-t border-neutral-800">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 border border-neutral-700 text-neutral-400 hover:text-white text-xs font-bold uppercase"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="btn-ecs-primary text-xs uppercase tracking-wider py-2 px-6 font-bold cursor-pointer"
                >
                  {saving ? 'Creating...' : 'Create Account'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
