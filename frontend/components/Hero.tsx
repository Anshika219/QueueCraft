import Link from "next/link";

export default function Hero() {
  return (
    <section className="w-full overflow-x-hidden bg-gradient-to-b from-indigo-50/60 to-white py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        {/* Left Copy */}
        <div className="space-y-6">
          <span className="inline-block rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-indigo-700">
            Smart Queue Management
          </span>

          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
            End the wait for your local service shop.
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-gray-600 sm:text-lg">
            QueueCraft helps salons, studios, and repair shops manage slot
            bookings, track live customer queues, and send AI-assisted wait-time
            updates—all from one simple dashboard.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/dashboard"
              className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700"
            >
              Open Dashboard
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center justify-center rounded-lg border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50"
            >
              Learn More
            </Link>
          </div>
        </div>

        {/* Right Live Queue Preview Placeholder */}
        <div className="w-full rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between border-b border-gray-100 pb-3">
            <div>
              <p className="text-sm font-semibold text-gray-900">
                Live Queue Preview
              </p>
              <p className="text-xs text-gray-500">Downtown Studio • Today</p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Active
            </span>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between rounded-xl border border-gray-100 bg-gray-50 px-4 py-3">
              <div>
                <p className="text-sm font-medium text-gray-900">
                  #104 — Haircut &amp; Styling
                </p>
                <p className="text-xs text-gray-500">In progress</p>
              </div>
              <span className="text-xs font-semibold text-indigo-600">
                Now Serving
              </span>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-gray-100 bg-white px-4 py-3">
              <div>
                <p className="text-sm font-medium text-gray-900">
                  #105 — Express Repair
                </p>
                <p className="text-xs text-gray-500">Checked in</p>
              </div>
              <span className="text-xs font-medium text-gray-600">~12 min</span>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-gray-100 bg-white px-4 py-3">
              <div>
                <p className="text-sm font-medium text-gray-900">
                  #106 — Consultation
                </p>
                <p className="text-xs text-gray-500">Booked slot</p>
              </div>
              <span className="text-xs font-medium text-gray-600">~25 min</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}