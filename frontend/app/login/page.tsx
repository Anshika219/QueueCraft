"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("Demo sign-in ready — connect authentication to continue.");
  }

  return (
    <section className="mx-auto flex w-full max-w-md px-4 py-16 sm:px-6">
      <div className="w-full rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="text-center">
          <span className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-base font-bold text-white">
            Q
          </span>
          <h1 className="mt-5 text-2xl font-bold tracking-tight text-gray-900">
            Welcome back
          </h1>
          <p className="mt-2 text-sm text-gray-500">Sign in to manage your QueueCraft workspace.</p>
        </div>

        <form className="mt-7 space-y-5" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email address</label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="mt-2 h-11 w-full rounded-lg border border-gray-300 px-3 text-sm text-gray-900 outline-none transition-shadow focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              placeholder="you@company.com"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="mt-2 h-11 w-full rounded-lg border border-gray-300 px-3 text-sm text-gray-900 outline-none transition-shadow focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              placeholder="Enter your password"
            />
          </div>

          <div className="flex items-center justify-between gap-4">
            <label className="flex items-center gap-2 text-sm text-gray-600">
              <input type="checkbox" className="h-4 w-4 rounded border-gray-300 text-indigo-600" />
              Remember me
            </label>
            <Link href="/forgot-password" className="text-sm font-semibold text-indigo-600 hover:text-indigo-700">
              Forgot password?
            </Link>
          </div>

          <button type="submit" className="h-11 w-full rounded-lg bg-indigo-600 text-sm font-semibold text-white transition-colors hover:bg-indigo-700">
            Sign in
          </button>

          {status && (
            <p role="status" className="rounded-lg bg-indigo-50 px-3 py-2 text-center text-sm text-indigo-700">
              {status}
            </p>
          )}
        </form>

        <div className="my-6 flex items-center gap-3">
          <div className="h-px flex-1 bg-gray-200" />
          <span className="text-xs text-gray-400">or</span>
          <div className="h-px flex-1 bg-gray-200" />
        </div>

        <button type="button" className="flex h-11 w-full items-center justify-center gap-3 rounded-lg border border-gray-300 text-sm font-semibold text-gray-700 hover:bg-gray-50">
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            <path fill="#4285F4" d="M21.6 12.227c0-.709-.064-1.391-.182-2.045H12v3.868h5.382a4.6 4.6 0 01-1.995 3.018v2.51h3.232c1.891-1.741 2.981-4.305 2.981-7.351z"/>
            <path fill="#34A853" d="M12 22c2.7 0 4.964-.895 6.619-2.422l-3.232-2.509c-.895.6-2.041.955-3.387.955-2.6 0-4.805-1.755-5.591-4.114H3.064v2.591A10 10 0 0012 22z"/>
            <path fill="#FBBC05" d="M6.409 13.91A6.01 6.01 0 016.091 12c0-.664.114-1.309.318-1.91V7.499H3.064A10 10 0 002 12c0 1.614.386 3.142 1.064 4.501l3.345-2.591z"/>
            <path fill="#EA4335" d="M12 5.976c1.468 0 2.786.505 3.823 1.495l2.868-2.868C16.959 2.991 14.695 2 12 2a10 10 0 00-8.936 5.499l3.345 2.591C7.195 7.731 9.4 5.976 12 5.976z"/>
          </svg>
          Continue with Google
        </button>

        <p className="mt-6 text-center text-sm text-gray-600">
          New to QueueCraft?{" "}
          <Link href="/dashboard" className="font-semibold text-indigo-600 hover:text-indigo-700">
            Create a workspace
          </Link>
        </p>
      </div>
    </section>
  );
}