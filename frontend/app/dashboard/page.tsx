type QueueType = "Walk-in" | "Booked";
type QueueStatus = "Waiting" | "In Service" | "Ready";

interface QueueRow {
  token: string;
  name: string;
  service: string;
  type: QueueType;
  wait: string;
  status: QueueStatus;
}

const queueRows: QueueRow[] = [
  { token: "A-101", name: "Maya Chen", service: "Haircut", type: "Walk-in", wait: "6 min", status: "In Service" },
  { token: "B-204", name: "Jordan Lee", service: "Beard Trim", type: "Booked", wait: "12 min", status: "Waiting" },
  { token: "A-102", name: "Priya Shah", service: "Color Refresh", type: "Walk-in", wait: "18 min", status: "Waiting" },
  { token: "B-205", name: "Sam Rivera", service: "Styling", type: "Booked", wait: "3 min", status: "Ready" },
];

export default function DashboardPage() {
  const kpis = [
    { label: "Active Queue", value: "8", detail: "2 ready now" },
    { label: "Avg Wait Time", value: "14 min", detail: "3 min below target" },
    { label: "Booked Slots Today", value: "22", detail: "18 confirmed" },
    { label: "Completed", value: "15", detail: "Today" },
  ];

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            Live Shop Dashboard
          </h1>
          <p className="mt-1 text-sm text-gray-500">Monday, December 31 · 10:30 AM</p>
        </div>
        <button
          type="button"
          className="inline-flex h-10 items-center justify-center rounded-lg bg-indigo-600 px-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700"
        >
          + Add Walk-in
        </button>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi) => (
          <div key={kpi.label} className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-gray-500">{kpi.label}</p>
            <p className="mt-2 text-2xl font-bold text-gray-900">{kpi.value}</p>
            <p className="mt-1 text-xs text-gray-500">{kpi.detail}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(280px,1fr)]">
        <div className="min-w-0 rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
            <h2 className="font-semibold text-gray-900">Live Queue</h2>
            <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
              Live
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-5 py-3 font-semibold">Token</th>
                  <th className="px-5 py-3 font-semibold">Customer</th>
                  <th className="px-5 py-3 font-semibold">Service</th>
                  <th className="px-5 py-3 font-semibold">Type</th>
                  <th className="px-5 py-3 font-semibold">Wait</th>
                  <th className="px-5 py-3 font-semibold">Status</th>
                  <th className="px-5 py-3 font-semibold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {queueRows.map((row) => (
                  <tr key={row.token} className="text-gray-700">
                    <td className="px-5 py-4 font-semibold text-indigo-600">{row.token}</td>
                    <td className="px-5 py-4 font-medium text-gray-900">{row.name}</td>
                    <td className="px-5 py-4">{row.service}</td>
                    <td className="px-5 py-4">
                      <span className={row.type === "Walk-in" ? "rounded-full bg-amber-50 px-2 py-1 text-xs font-semibold text-amber-700" : "rounded-full bg-blue-50 px-2 py-1 text-xs font-semibold text-blue-700"}>
                        {row.type}
                      </span>
                    </td>
                    <td className="px-5 py-4">{row.wait}</td>
                    <td className="px-5 py-4">
                      <span className={row.status === "In Service" ? "rounded-full bg-indigo-50 px-2 py-1 text-xs font-semibold text-indigo-700" : row.status === "Ready" ? "rounded-full bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-700" : "rounded-full bg-gray-100 px-2 py-1 text-xs font-semibold text-gray-700"}>
                        {row.status}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <button type="button" className="rounded-md border border-gray-200 px-3 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-50">
                        Call next
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <aside className="rounded-xl bg-slate-900 p-6 text-white shadow-sm">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-500">
            <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth="1.8" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z" />
            </svg>
          </div>
          <h2 className="mt-5 text-lg font-semibold">AI Wait-Time Insights</h2>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            Based on current service durations, the next 3 customers may wait 8–14 minutes.
          </p>
          <div className="mt-5 rounded-lg bg-slate-800 p-4">
            <p className="text-xs font-medium text-slate-400">Recommended action</p>
            <p className="mt-1 text-sm text-white">Notify 3 customers before their estimated turn.</p>
          </div>
          <button type="button" className="mt-5 w-full rounded-lg bg-indigo-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-400">
            Notify Customers
          </button>
        </aside>
      </div>
    </section>
  );
}