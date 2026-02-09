import { getCsrfToken } from "next-auth/react";
import React from "react";

export default async function SignIn() {
  const csrfToken = await getCsrfToken();
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <form className="bg-white p-8 rounded shadow-md w-full max-w-md" method="post" action="/api/auth/callback/credentials">
        <input name="csrfToken" type="hidden" defaultValue={csrfToken} />
        <h2 className="text-2xl font-bold mb-6 text-primary">Sign In</h2>
        <div className="mb-4">
          <label className="block mb-2 text-secondary" htmlFor="username">Username</label>
          <input className="w-full border border-accent rounded px-3 py-2" name="username" type="text" required />
        </div>
        <div className="mb-6">
          <label className="block mb-2 text-secondary" htmlFor="password">Password</label>
          <input className="w-full border border-accent rounded px-3 py-2" name="password" type="password" required />
        </div>
        <button className="w-full bg-primary text-white py-2 rounded hover:bg-blue-700 transition">Sign In</button>
      </form>
    </div>
  );
}
