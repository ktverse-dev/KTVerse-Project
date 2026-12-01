"use client";
import { useState } from "react";
import { supabase, backendReady } from "@/lib/supabase";
import { usernameToAuthEmail } from "@/lib/auth-identity";
import { useRouter } from "next/navigation";

export default function AuthForm({ mode }: { mode: "signup" | "login" }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [display, setDisplay] = useState("");
  const [dob, setDob] = useState("");
  const [message, setMessage] = useState("");
  const [recoveryCodes, setRecoveryCodes] = useState<string[]>([]);
  const [savedCodes, setSavedCodes] = useState(false);
  const [busy, setBusy] = useState(false);
  const router = useRouter();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!supabase) {
      setMessage("Backend not connected yet. Check the Supabase URL and anon key in Netlify.");
      return;
    }
    setBusy(true);
    setMessage("");
    try {
      const normalizedUsername = username.trim().toLowerCase();
      if (mode === "signup") {
        const response = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username: normalizedUsername, password, displayName: display, birthday: dob || null })
        });
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || "Could not create account.");
        setRecoveryCodes(result.recoveryCodes || []);
        const { error: loginError } = await supabase.auth.signInWithPassword({
          email: usernameToAuthEmail(normalizedUsername), password
        });
        if (loginError) throw loginError;
        setMessage("Your account is ready. Save these recovery codes somewhere safe; they will only be shown once.");
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: usernameToAuthEmail(normalizedUsername), password
        });
        if (error) throw new Error("Incorrect username or password.");
        router.push("/dashboard");
        router.refresh();
      }
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  }

  return <form className="form" onSubmit={submit}>
    <div className="eyebrow">{mode === "signup" ? "Join the community" : "Welcome back"}</div>
    <h2 className="serif">{mode === "signup" ? "Create your account" : "Sign in to KTVerse"}</h2>
    {mode === "signup" && <>
      <div className="field"><label>Username (Instagram-style)</label><input required value={username} onChange={e => setUsername(e.target.value)} minLength={3} maxLength={30} pattern="[A-Za-z0-9._]+" autoComplete="username" placeholder="your.username" /><small className="muted">3–30 characters: letters, numbers, dots and underscores. You can change it later.</small></div>
      <div className="field"><label>Display name</label><input required value={display} onChange={e => setDisplay(e.target.value)} maxLength={40} /></div>
      <div className="field"><label>Birthday (optional)</label><input type="date" value={dob} onChange={e => setDob(e.target.value)} /><small className="muted">Birthday is optional. Public visibility can be configured separately.</small></div>
    </>}
    {mode === "login" && <div className="field"><label>Username</label><input required value={username} onChange={e => setUsername(e.target.value)} autoComplete="username" /></div>}
    <div className="field"><label>Password (minimum 10 characters)</label><input type="password" minLength={mode === "signup" ? 10 : 1} required value={password} onChange={e => setPassword(e.target.value)} autoComplete={mode === "signup" ? "new-password" : "current-password"} /></div>
    <button className="btn" disabled={busy || recoveryCodes.length > 0}>{busy ? "Please wait…" : mode === "signup" ? "Create account" : "Sign in"}</button>
    {mode === "login" && <p className="muted"><a href="/recover">Forgot password? Use a recovery code.</a></p>}
    {!backendReady && <p className="muted">Demo state: connect Supabase to enable real accounts.</p>}
    {message && <p className="notice" style={{ marginTop: 14 }}>{message}</p>}
    {recoveryCodes.length > 0 && <section className="notice" style={{ marginTop: 14 }}>
      <strong>Your one-time recovery codes</strong>
      <p>Each code works once. Save them now. KTVerse cannot email or retrieve them later.</p>
      <ul>{recoveryCodes.map(code => <li key={code}><code>{code}</code></li>)}</ul>
      <button type="button" className="btn" onClick={() => { navigator.clipboard?.writeText(recoveryCodes.join("\\n")); setSavedCodes(true); }}>{savedCodes ? "Copied — save them safely" : "Copy recovery codes"}</button>
      <p className="muted">After saving, you can continue to your dashboard. If you lose every code, password recovery may not be possible.</p>
      <button type="button" className="btn" onClick={() => { setRecoveryCodes([]); router.push("/dashboard"); router.refresh(); }}>I saved my codes — continue</button>
    </section>}
  </form>;
}
