import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  ClipboardList,
  Clock3,
  Plus,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../lib/api';
import useAuth from '../lib/useAuth';

const statusStyles = {
  todo: 'bg-amber-50 text-amber-800 ring-amber-200',
  in_progress: 'bg-teal-50 text-teal-800 ring-teal-200',
  done: 'bg-emerald-50 text-emerald-800 ring-emerald-200',
};

const formatStatus = (status = 'todo') =>
  status.replaceAll('_', ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());

function Dashboard() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    api
      .get('/api/tasks', { signal: controller.signal })
      .then(({ data }) => setTasks(Array.isArray(data) ? data : []))
      .catch((requestError) => {
        if (!controller.signal.aborted) {
          setError(
            requestError.response?.data?.message ||
              'Unable to load your overview. Check that the API and MongoDB are running.'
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

  const openCount = tasks.filter((task) => task.status !== 'done').length;
  const inProgressCount = tasks.filter((task) => task.status === 'in_progress').length;
  const completedCount = tasks.filter((task) => task.status === 'done').length;
  const recentTasks = tasks.slice(0, 5);
  const firstName = user?.name?.trim().split(/\s+/)[0] || 'there';

  const metrics = [
    { label: 'All requests', value: tasks.length, icon: ClipboardList, detail: 'Across your workspace' },
    { label: 'Open requests', value: openCount, icon: Clock3, detail: 'Waiting to be resolved' },
    { label: 'In progress', value: inProgressCount, icon: ArrowUpRight, detail: 'Currently being worked on' },
    { label: 'Completed', value: completedCount, icon: BadgeCheck, detail: 'Successfully resolved' },
  ];

  return (
    <section className="page-enter mx-auto max-w-7xl space-y-7">
      <header className="flex flex-col justify-between gap-5 rounded-3xl bg-gradient-to-br from-[#123b36] via-[#14574d] to-[#0f766e] p-6 text-white shadow-xl shadow-teal-950/10 sm:flex-row sm:items-end sm:p-8">
        <div>
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold tracking-wide text-teal-50">
            <span className="h-2 w-2 rounded-full bg-teal-300" />
            PRODUCT SERVICE OVERVIEW
          </p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Good to see you, {firstName}.</h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-teal-50/75 sm:text-base">
            Keep returns, repairs, and warranties on track from one calm, clear workspace.
          </p>
        </div>
        <Link
          to="/new-request"
          className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-teal-200 px-5 py-3 text-sm font-bold text-teal-950 shadow-md shadow-black/10 transition hover:bg-white"
        >
          <Plus size={18} />
          Create a request
        </Link>
      </header>

      {error && (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map(({ label, value, icon: Icon, detail }) => (
          <article key={label} className="surface-card p-5 transition hover:-translate-y-0.5 hover:shadow-lg">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-slate-500">{label}</p>
                <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
                  {loading ? <span className="text-2xl text-slate-300">—</span> : value}
                </p>
              </div>
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700 ring-1 ring-teal-100">
                <Icon size={20} />
              </span>
            </div>
            <p className="mt-4 text-xs text-slate-500">{detail}</p>
          </article>
        ))}
      </div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.7fr)_minmax(260px,0.8fr)]">
        <section className="surface-card overflow-hidden">
          <div className="flex items-center justify-between gap-4 border-b border-slate-100 px-5 py-5 sm:px-6">
            <div>
              <h2 className="font-bold text-slate-900">Recent requests</h2>
              <p className="mt-1 text-sm text-slate-500">The latest activity in your workspace</p>
            </div>
            <Link to="/requests" className="inline-flex items-center gap-1 text-sm font-semibold text-teal-700 hover:text-teal-900">
              View all <ArrowRight size={15} />
            </Link>
          </div>
          {loading ? (
            <p className="px-6 py-10 text-center text-sm text-slate-500">Loading requests…</p>
          ) : recentTasks.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
                <ClipboardList size={22} />
              </span>
              <p className="mt-4 font-semibold text-slate-800">Your queue is clear</p>
              <p className="mt-1 text-sm text-slate-500">Create a request to start tracking service work.</p>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {recentTasks.map((task) => (
                <li key={task._id} className="flex items-center justify-between gap-4 px-5 py-4 sm:px-6">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-800">{task.title}</p>
                    <p className="mt-1 truncate text-xs text-slate-500">{task.description || 'No description provided'}</p>
                  </div>
                  <span className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ring-inset ${statusStyles[task.status] || statusStyles.todo}`}>
                    {formatStatus(task.status)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <aside className="surface-card p-5 sm:p-6">
          <h2 className="font-bold text-slate-900">Quick actions</h2>
          <p className="mt-1 text-sm text-slate-500">Pick up where you need to.</p>
          <div className="mt-5 space-y-3">
            <Link to="/new-request" className="group flex items-center justify-between rounded-xl border border-teal-100 bg-teal-50/70 p-4 transition hover:border-teal-300 hover:bg-teal-50">
              <span>
                <span className="block text-sm font-semibold text-teal-950">Start a return</span>
                <span className="mt-1 block text-xs text-teal-800/70">Log a new product request</span>
              </span>
              <ArrowRight size={17} className="text-teal-700 transition group-hover:translate-x-1" />
            </Link>
            <Link to="/requests" className="group flex items-center justify-between rounded-xl border border-slate-200 p-4 transition hover:border-teal-200 hover:bg-teal-50/40">
              <span>
                <span className="block text-sm font-semibold text-slate-800">Review requests</span>
                <span className="mt-1 block text-xs text-slate-500">See details and AI summaries</span>
              </span>
              <ArrowRight size={17} className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-teal-700" />
            </Link>
          </div>
        </aside>
      </div>
    </section>
  );
}

export default Dashboard;
