import Link from "next/link";

export default function AboutPage() {
  return (
    <section>
      <div className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">About QueueCraft</p>
        <h1 className="mx-auto mt-3 max-w-3xl text-3xl font-bold tracking-tight text-gray-900 sm:text-5xl">
          Less waiting. Better service. Happier customers.
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-600">
          QueueCraft helps salons, studios, repair shops, and other local service teams manage bookings and live queues from one simple workspace.
        </p>
      </div>

      <div className="border-y border-gray-100 bg-gray-50">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-bold text-gray-900">How It Works</h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              ["1", "Create a service", "Set appointment types, duration estimates, and team availability."],
              ["2", "Let customers join", "Accept advance bookings or add walk-ins as they arrive."],
              ["3", "Keep everyone updated", "Move customers through the queue and send timely wait updates."],
            ].map(([number, title, description]) => (
              <div key={number} className="rounded-xl border border-gray-200 bg-white p-6 text-center">
                <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white">{number}</span>
                <h3 className="mt-4 font-semibold text-gray-900">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-gray-600">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="text-center text-2xl font-bold text-gray-900">Built For</h2>
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            ["Salons & Barbers", "Balance appointments and walk-ins while keeping chairs moving."],
            ["Creative Studios", "Schedule sessions, manage client arrivals, and reduce lobby congestion."],
            ["Repair Shops", "Track intake, service status, and customer-ready notifications."],
          ].map(([title, description]) => (
            <article key={title} className="rounded-xl border border-gray-200 p-6 shadow-sm">
              <h3 className="font-semibold text-gray-900">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">{description}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 rounded-2xl bg-indigo-600 px-6 py-10 text-center sm:flex-row sm:text-left">
          <div>
            <h2 className="text-2xl font-bold text-white">Ready for a smoother queue?</h2>
            <p className="mt-2 text-sm text-indigo-100">Open the dashboard and see QueueCraft in action.</p>
          </div>
          <Link href="/dashboard" className="shrink-0 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-indigo-700 hover:bg-indigo-50">
            View Dashboard
          </Link>
        </div>
      </div>
    </section>
  );
}