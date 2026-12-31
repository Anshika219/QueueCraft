import Link from "next/link";
import Hero from "@/components/Hero";
import Card from "@/components/Card";

const features = [
  {
    title: "Slot Bookings",
    description:
      "Let customers reserve exact time slots online, reduce phone tag, and keep your shop schedule balanced throughout the day.",
    action: (
      <Link
        href="/dashboard"
        className="text-sm font-semibold text-indigo-600 hover:text-indigo-700"
      >
        Explore bookings →
      </Link>
    ),
  },
  {
    title: "Live Queue Tracker",
    description:
      "Monitor walk-ins and booked clients side-by-side in real time with simple status updates your staff can manage in one tap.",
    action: (
      <Link
        href="/dashboard"
        className="text-sm font-semibold text-indigo-600 hover:text-indigo-700"
      >
        View live queue →
      </Link>
    ),
  },
  {
    title: "AI Wait-Time Updates",
    description:
      "Automatically estimate service durations and notify waiting customers when their turn is coming up so they arrive right on time.",
    action: (
      <Link
        href="/about"
        className="text-sm font-semibold text-indigo-600 hover:text-indigo-700"
      >
        How it works →
      </Link>
    ),
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            Everything you need to run a smoother queue
          </h2>
          <p className="mt-2 text-base text-gray-600">
            Built for busy local teams who want fewer crowded lobbies and
            happier repeat customers.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card
              key={feature.title}
              title={feature.title}
              description={feature.description}
              action={feature.action}
            />
          ))}
        </div>
      </section>
    </>
  );
}