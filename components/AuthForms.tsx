"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/browser";

export function SignUpForm() {
  const [message, setMessage] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");
    try {
      const supabase = createClient();
      const fd = new FormData(e.currentTarget);
      const email = String(fd.get("email") || "");
      const password = String(fd.get("password") || "");
      const full_name = String(fd.get("full_name") || "");
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback`,
          data: { full_name, role: "viewer" }
        }
      });
      setMessage(error ? error.message : "Account created.");
    } catch {
      setMessage("Add Supabase keys in .env.local to enable sign up.");
    }
  }
  return (
    <form className="form-grid" onSubmit={submit}>
      <label>Full name<input name="full_name" required /></label>
      <label>Email<input name="email" type="email" required /></label>
      <label>Password<input name="password" type="password" minLength={8} required /></label>
      <button className="button" type="submit">Create account</button>
      {message ? <div className="note">{message}</div> : null}
    </form>
  );
}

export function LoginForm() {
  const [message, setMessage] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");
    try {
      const supabase = createClient();
      const fd = new FormData(e.currentTarget);
      const email = String(fd.get("email") || "");
      const password = String(fd.get("password") || "");
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) return setMessage(error.message);
      window.location.href = "/account";
    } catch {
      setMessage("Add Supabase keys in .env.local to enable sign in.");
    }
  }
  return (
    <form className="form-grid" onSubmit={submit}>
      <label>Email<input name="email" type="email" required /></label>
      <label>Password<input name="password" type="password" required /></label>
      <button className="button" type="submit">Sign in</button>
      {message ? <div className="note">{message}</div> : null}
    </form>
  );
}
