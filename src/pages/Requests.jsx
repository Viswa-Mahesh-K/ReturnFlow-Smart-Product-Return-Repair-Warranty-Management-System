import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import api from '../lib/api';

function Requests() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [summaries, setSummaries] = useState({});
  const [summarizingId, setSummarizingId] = useState(null);
  const [aiAvailable, setAiAvailable] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    Promise.all([
      api.get('/api/tasks', { signal: controller.signal }),
      api.get('/api/ai/status', { signal: controller.signal }),
    ])
      .then(([tasksResponse, statusResponse]) => {
        setTasks(tasksResponse.data);
        setAiAvailable(statusResponse.data.available);
      })
      .catch((requestError) => {
        if (!controller.signal.aborted) {
          setError(
            requestError.response?.data?.message ||
              'Unable to load requests. Check that the API and MongoDB are running.'
          );
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, []);

  const summarizeTask = async (taskId) => {
    setSummarizingId(taskId);
    setError('');
    try {
      const response = await api.post(`/api/ai/tasks/${taskId}/summarize`);
      setSummaries((current) => ({
        ...current,
        [taskId]: response.data.summary,
      }));
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          'Unable to summarize this task. Please try again.'
      );
    } finally {
      setSummarizingId(null);
    }
  };

  return (
    <section className="mx-auto max-w-5xl space-y-6">
      <header>
        <p className="text-sm font-semibold uppercase tracking-wide text-teal-700">
          AI Task Auto-Summarizer
        </p>
        <h1 className="mt-1 text-3xl font-bold text-gray-900">Requests</h1>
        <p className="mt-2 text-gray-600">
          Review requests and generate concise AI summaries through the secure backend proxy.
        </p>
      </header>

      {error && (
        <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {!aiAvailable && (
        <div role="status" className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          AI summarization is not configured on the backend.
        </div>
      )}

      <div className="space-y-4">
        {loading ? (
          <p className="rounded-2xl border border-slate-200 bg-white px-5 py-10 text-center text-gray-500">Loading requests…</p>
        ) : tasks.length === 0 ? (
          <p className="rounded-2xl border border-slate-200 bg-white px-5 py-10 text-center text-gray-500">No requests are available.</p>
        ) : (
          tasks.map((task) => (
            <article key={task._id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="max-w-2xl">
                  <h2 className="text-lg font-semibold text-gray-900">{task.title}</h2>
                  <p className="mt-1 text-sm text-gray-600">{task.description || 'No description'}</p>
                  <p className="mt-3 text-xs font-medium uppercase text-gray-500">
                    {task.status?.replace('_', ' ')}
                    {task.dueDate ? ` · Due ${new Date(task.dueDate).toLocaleDateString()}` : ''}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => summarizeTask(task._id)}
                  disabled={!aiAvailable || summarizingId === task._id}
                  className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-teal-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Sparkles size={16} />
                  {summarizingId === task._id ? 'Summarizing…' : 'Summarize'}
                </button>
              </div>
              {summaries[task._id] && (
                <div className="mt-4 rounded-xl border border-teal-100 bg-teal-50 p-4">
                  <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-teal-800">AI summary</p>
                  <p className="whitespace-pre-wrap text-sm leading-6 text-gray-800">{summaries[task._id]}</p>
                </div>
              )}
            </article>
          ))
        )}
      </div>
    </section>
  );
}

export default Requests;
