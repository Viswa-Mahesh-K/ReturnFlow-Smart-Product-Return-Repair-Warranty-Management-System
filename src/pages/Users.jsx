import { useEffect, useState } from 'react';
import { Pencil, Plus, Trash2, UserRound, X } from 'lucide-react';
import api from '../lib/api';
import useAuth from '../lib/useAuth';

const emptyForm = { name: '', email: '', password: '', role: 'member' };

function Users() {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    api
      .get('/api/users', { signal: controller.signal })
      .then((response) => {
        setUsers(response.data);
        setError('');
      })
      .catch((requestError) => {
        if (controller.signal.aborted) {
          return;
        }

        setError(
          requestError.response?.data?.message ||
            'Unable to load users. Check that the API and MongoDB are running.'
        );
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, []);

  const updateForm = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const submitForm = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError('');
    setNotice('');

    const payload = {
      name: form.name.trim(),
      email: form.email.trim().toLowerCase(),
      role: form.role,
    };
    if (!editingId) {
      payload.password = form.password;
    }

    try {
      if (editingId) {
        const response = await api.patch(`/api/users/${editingId}`, payload);
        setUsers((currentUsers) =>
          currentUsers.map((user) =>
            user._id === editingId ? response.data : user
          )
        );
        setNotice('User updated.');
      } else {
        const response = await api.post('/api/users', payload);
        setUsers((currentUsers) => [response.data, ...currentUsers]);
        setNotice('User created.');
      }

      resetForm();
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          'Unable to save this user. Please try again.'
      );
    } finally {
      setSaving(false);
    }
  };

  const startEditing = (user) => {
    setForm({ name: user.name, email: user.email, password: '', role: user.role });
    setEditingId(user._id);
    setError('');
    setNotice('');
  };

  const removeUser = async (user) => {
    if (!window.confirm(`Delete ${user.name}? This cannot be undone.`)) {
      return;
    }

    setDeletingId(user._id);
    setError('');
    setNotice('');

    try {
      await api.delete(`/api/users/${user._id}`);
      setUsers((currentUsers) =>
        currentUsers.filter((currentUser) => currentUser._id !== user._id)
      );
      if (editingId === user._id) {
        resetForm();
      }
      setNotice('User deleted.');
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          'Unable to delete this user. Please try again.'
      );
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <section className="mx-auto max-w-5xl space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-teal-700">
            ReturnFlow directory
          </p>
          <h1 className="mt-1 text-3xl font-bold text-gray-900">Users</h1>
          <p className="mt-2 text-gray-600">
            Create, update, and remove users stored in MongoDB.
          </p>
        </div>
        <div className="rounded-xl border bg-white px-5 py-3 text-sm text-gray-600 shadow-sm">
          <span className="font-semibold text-gray-900">{users.length}</span>{' '}
          {users.length === 1 ? 'user' : 'users'}
        </div>
      </header>

      {(error || notice) && (
        <div
          role={error ? 'alert' : 'status'}
          className={`rounded-lg border px-4 py-3 text-sm ${
            error
              ? 'border-red-200 bg-red-50 text-red-700'
              : 'border-green-200 bg-green-50 text-green-700'
          }`}
        >
          {error || notice}
        </div>
      )}

      <form
        onSubmit={submitForm}
        className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:grid-cols-[1fr_1fr_1fr_150px_auto]"
      >
        <div>
          <label htmlFor="user-name" className="mb-1 block text-sm font-medium text-gray-700">
            Name
          </label>
          <input
            id="user-name"
            name="name"
            value={form.name}
            onChange={updateForm}
            maxLength={100}
            autoComplete="name"
            required
            className="w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-50"
            placeholder="Alex Morgan"
          />
        </div>
        <div>
          <label htmlFor="user-email" className="mb-1 block text-sm font-medium text-gray-700">
            Email
          </label>
          <input
            id="user-email"
            name="email"
            type="email"
            value={form.email}
            onChange={updateForm}
            maxLength={254}
            autoComplete="email"
            required
            className="w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-50"
            placeholder="alex@example.com"
          />
        </div>
        {!editingId && (
          <div>
            <label htmlFor="user-password" className="mb-1 block text-sm font-medium text-gray-700">
              Temporary password
            </label>
            <input
              id="user-password"
              name="password"
              type="password"
              value={form.password}
              onChange={updateForm}
              minLength={8}
              maxLength={72}
              autoComplete="new-password"
              required
              className="w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-50"
            />
          </div>
        )}
        <div>
          <label htmlFor="user-role" className="mb-1 block text-sm font-medium text-gray-700">
            Role
          </label>
          <select
            id="user-role"
            name="role"
            value={form.role}
            onChange={updateForm}
            className="w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-50"
          >
            <option value="member">Member</option>
            <option value="admin">Admin</option>
          </select>
        </div>
        <div className="flex items-end gap-2">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 font-semibold text-white hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {editingId ? <Pencil size={16} /> : <Plus size={18} />}
            {saving ? 'Saving…' : editingId ? 'Save changes' : 'Add user'}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              aria-label="Cancel editing"
              className="inline-flex min-h-11 items-center justify-center rounded-lg border px-3 text-gray-600 hover:bg-gray-50"
            >
              <X size={18} />
            </button>
          )}
        </div>
      </form>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b px-5 py-4">
          <h2 className="font-semibold text-gray-900">All users</h2>
        </div>
        {loading ? (
          <p className="px-5 py-10 text-center text-gray-500">Loading users…</p>
        ) : users.length === 0 ? (
          <div className="px-5 py-12 text-center">
            <UserRound className="mx-auto mb-3 text-gray-400" size={28} />
            <p className="font-medium text-gray-800">No users yet</p>
            <p className="mt-1 text-sm text-gray-500">
              Add a user above to save the first record to MongoDB.
            </p>
          </div>
        ) : (
          <ul className="divide-y">
            {users.map((user) => (
              <li
                key={user._id}
                className="flex flex-wrap items-center justify-between gap-4 px-5 py-4"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-50 font-semibold text-teal-800">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-medium text-gray-900">{user.name}</p>
                    <p className="truncate text-sm text-gray-500">{user.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                    user.role === 'admin'
                      ? 'bg-teal-100 text-teal-800'
                      : 'bg-gray-100 text-gray-700'
                  }`}>
                    {user.role}
                  </span>
                  <button
                    type="button"
                    onClick={() => startEditing(user)}
                    aria-label={`Edit ${user.name}`}
                    className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
                  >
                    <Pencil size={15} />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => removeUser(user)}
                    disabled={
                      deletingId === user._id ||
                      currentUser?._id === user._id
                    }
                    aria-label={`Delete ${user.name}`}
                    className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm text-red-700 hover:bg-red-50 disabled:opacity-60"
                  >
                    <Trash2 size={15} />
                    {deletingId === user._id ? 'Deleting…' : 'Delete'}
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export default Users;
