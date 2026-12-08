import { ArrowRight, BadgeCheck, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

function Warranty() {
  return (
    <section className="page-enter mx-auto max-w-5xl space-y-6">
      <header>
        <p className="text-sm font-semibold uppercase tracking-wide text-teal-700">Customer care</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">Warranty</h1>
        <p className="mt-2 text-slate-600">Keep warranty-related product service work easy to follow.</p>
      </header>
      <div className="surface-card flex flex-col items-center px-6 py-14 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 ring-1 ring-teal-100">
          <BadgeCheck size={25} />
        </span>
        <h2 className="mt-5 text-lg font-bold text-slate-900">Warranty records in one place</h2>
        <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
          Start a request to capture the product issue and give your team a clear place to manage follow-up.
        </p>
        <Link to="/new-request" className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800">
          <Plus size={17} /> Create a request <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}

export default Warranty;