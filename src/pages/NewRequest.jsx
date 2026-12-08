import { useState } from 'react';
import { Link } from 'lucide-react';
import api from '../lib/api';

const maxFileSize = 5 * 1024 * 1024;
const maxFileCount = 5;
const allowedImageTypes = new Set([
  'image/avif',
  'image/gif',
  'image/jpeg',
  'image/png',
  'image/webp',
]);

function NewRequest() {
  const [form, setForm] = useState({ title: '', description: '', dueDate: '' });
  const [attachments, setAttachments] = useState([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [createdTask, setCreatedTask] = useState(null);

  const updateForm = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const selectAttachments = (event) => {
    const files = Array.from(event.target.files || []);
    const invalidFile = files.find(
      (file) => !allowedImageTypes.has(file.type) || file.size > maxFileSize
    );

    if (files.length > maxFileCount) {
      setError(`Choose no more than ${maxFileCount} images.`);
      setAttachments([]);
      event.target.value = '';
      return;
    }

    if (invalidFile) {
      setError(
        'Choose JPEG, PNG, GIF, WebP, or AVIF images that are 5 MB or smaller.'
      );
      setAttachments([]);
      event.target.value = '';
      return;
    }

    setError('');
    setAttachments(files);
  };

  const submitForm = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError('');
    setCreatedTask(null);

    const payload = new FormData();
    payload.append('title', form.title.trim());
    payload.append('description', form.description.trim());
    if (form.dueDate) {
      payload.append('dueDate', form.dueDate);
    }
    attachments.forEach((file) => payload.append('attachments', file));

    try {
      const response = await api.post('/api/tasks', payload);
      setCreatedTask(response.data);
      setForm({ title: '', description: '', dueDate: '' });
      setAttachments([]);
      event.target.reset();
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          'Unable to create the request. Please try again.'
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="mx-auto max-w-3xl space-y-6">
      <header>
        <p className="text-sm font-semibold uppercase tracking-wide text-teal-700">
          ReturnFlow requests
        </p>
        <h1 className="mt-1 text-3xl font-bold text-gray-900">New Request</h1>
        <p className="mt-2 text-gray-600">
          Create a request and attach product images for review.
        </p>
      </header>

      {error && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      {createdTask && (
        <div
          role="status"
          className="space-y-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
        >
          <p className="font-medium">Request created successfully.</p>
          {createdTask.attachments?.length > 0 && (
            <ul className="flex flex-wrap gap-3">
              {createdTask.attachments.map((url) => (
                <li key={url}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 underline"
                  >
                    <Link size={14} />
                    View uploaded image
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      <form
        onSubmit={submitForm}
        className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
      >
        <div>
          <label
            htmlFor="request-title"
            className="mb-1 block text-sm font-medium text-gray-700"
          >
            Request title
          </label>
          <input
            id="request-title"
            name="title"
            value={form.title}
            onChange={updateForm}
            maxLength={200}
            required
            className="w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-50"
            placeholder="Describe the return or repair"
          />
        </div>

        <div>
          <label
            htmlFor="request-description"
            className="mb-1 block text-sm font-medium text-gray-700"
          >
            Description
          </label>
          <textarea
            id="request-description"
            name="description"
            value={form.description}
            onChange={updateForm}
            maxLength={2000}
            rows={4}
            className="w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-50"
            placeholder="Add relevant details"
          />
        </div>

        <div>
          <label
            htmlFor="request-due-date"
            className="mb-1 block text-sm font-medium text-gray-700"
          >
            Due date
          </label>
          <input
            id="request-due-date"
            name="dueDate"
            type="date"
            value={form.dueDate}
            onChange={updateForm}
            className="rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-50"
          />
        </div>

        <div>
          <label
            htmlFor="request-attachments"
            className="mb-1 block text-sm font-medium text-gray-700"
          >
            Product images
          </label>
          <input
            id="request-attachments"
            name="attachments"
            type="file"
            accept="image/avif,image/gif,image/jpeg,image/png,image/webp"
            multiple
            onChange={selectAttachments}
            className="block w-full text-sm text-gray-700 file:mr-3 file:rounded-lg file:border-0 file:bg-teal-50 file:px-4 file:py-2 file:font-medium file:text-teal-800 hover:file:bg-teal-100"
          />
          <p className="mt-1 text-sm text-gray-500">
            Up to {maxFileCount} images; each image must be 5 MB or smaller.
          </p>
          {attachments.length > 0 && (
            <ul className="mt-3 space-y-1 text-sm text-gray-600">
              {attachments.map((file) => (
                <li key={`${file.name}-${file.lastModified}`}>
                  {file.name} ({(file.size / (1024 * 1024)).toFixed(2)} MB)
                </li>
              ))}
            </ul>
          )}
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex min-h-11 items-center justify-center rounded-xl bg-teal-700 px-5 py-2.5 font-semibold text-white shadow-sm transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {saving ? 'Creating request…' : 'Create request'}
        </button>
      </form>
    </section>
  );
}

export default NewRequest;
