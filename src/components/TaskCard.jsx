
import { ArrowUpRight } from 'lucide-react';

function TaskCard({ title, value, change, icon: Icon }) {
  return (
    <div className="rounded-xl border bg-white p-5 shadow-sm">
      <div className="flex justify-between">
        <div>
          <p className="text-sm text-gray-500">{title}</p>
          <h2 className="mt-3 text-3xl font-bold">{value}</h2>
        </div>
        <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
          {Icon ? <Icon size={22} /> : null}
        </div>
      </div>

      <div className="mt-5 flex items-center gap-2 text-sm">
        <ArrowUpRight size={16} className="text-green-600" />
        <span className="text-green-600">{change}</span>
        <span className="text-gray-400">vs. last month</span>
      </div>
    </div>
  );
}

export default TaskCard;
