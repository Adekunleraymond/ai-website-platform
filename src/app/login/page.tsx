"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const params = useSearchParams();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true); setMessage("");
    try {
      const supabase = createClient();
      if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({
          email, password, options: { data: { full_name: name }, emailRedirectTo: `${window.location.origin}/auth/callback` },
        });
        if (error) throw error;
        if (!data.session) {
          setMessage("Account created. Check your email to confirm your address, then sign in.");
        } else {
          router.push("/dashboard"); router.refresh();
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        router.push(params.get("next") || "/dashboard"); router.refresh();
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    } finally { setBusy(false); }
  }

  return <main className="flex min-h-screen items-center justify-center px-5 py-12">
    <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#111321]/90 p-8 shadow-2xl shadow-black/40">
      <Link href="/" className="text-sm text-violet-300">← Back to home</Link>
      <div className="mt-8 text-2xl font-semibold tracking-tight">{mode === "login" ? "Welcome back" : "Create your account"}</div>
      <p className="mt-2 text-sm text-slate-400">{mode === "login" ? "Sign in to manage your websites." : "Start building and managing your websites."}</p>
      <form onSubmit={submit} className="mt-8 space-y-4">
        {mode === "signup" && <label className="block text-sm text-slate-300">Your name<input required value={name} onChange={e=>setName(e.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 outline-none focus:border-violet-400" placeholder="Full name"/></label>}
        <label className="block text-sm text-slate-300">Email address<input required type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 outline-none focus:border-violet-400" placeholder="you@example.com"/></label>
        <label className="block text-sm text-slate-300">Password<input required minLength={8} type="password" autoComplete={mode==="login"?"current-password":"new-password"} value={password} onChange={e=>setPassword(e.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 outline-none focus:border-violet-400" placeholder="At least 8 characters"/></label>
        {message && <p role="status" className="rounded-xl border border-violet-300/20 bg-violet-400/10 p-3 text-sm text-violet-100">{message}</p>}
        <button disabled={busy} className="w-full rounded-xl bg-violet-500 px-4 py-3 font-semibold text-white transition hover:bg-violet-400 disabled:opacity-50">{busy ? "Please wait…" : mode==="login"?"Sign in":"Create account"}</button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-400">{mode==="login"?"New here?":"Already have an account?"} <button onClick={()=>{setMode(mode==="login"?"signup":"login");setMessage("");}} className="font-medium text-violet-300 hover:text-white">{mode==="login"?"Create an account":"Sign in"}</button></p>
    </div>
  </main>;
}
