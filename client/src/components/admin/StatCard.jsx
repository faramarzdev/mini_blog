export default function StatCard({ title, value, icon }) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">
            {title}
          </p>
          <p className="text-3xl font-bold text-slate-900 dark:text-slate-100">
            {value ?? 0}
          </p>
        </div>
        <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-500/10">
          {icon}
        </div>
      </div>
    </div>
  );
}
