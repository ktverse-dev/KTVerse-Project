"use client";
import { useState } from "react";
import { Layout } from "@/components/Site";

export default function RecoverPage() {
  const [username, setUsername] = useState("");
  const [recoveryCode, setRecoveryCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      const response = await fetch("/api/auth/recover", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, recoveryCode, newPassword })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Password reset failed.");
      setMessage("Password updated. You can now sign in with your username and new password.");
      setRecoveryCode("");
      setNewPassword("");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Password reset failed.");
    } finally { setBusy(false); }
  }

  return <Layout><form className="form" onSubmit={submit}>
    <div className="eyebrow">Account recovery</div><h2 className="serif">Reset your password</h2>
    <div className="field"><label>Username</label><input required value={username} onChange={e => setUsername(e.target.value)} /></div>
    <div className="field"><label>Unused recovery code</label><input required value={recoveryCode} onChange={e => setRecoveryCode(e.target.value)} autoComplete="off" /></div>
    <div className="field"><label>New password (10–72 characters)</label><input required type="password" minLength={10} maxLength={72} value={newPassword} onChange={e => setNewPassword(e.target.value)} autoComplete="new-password" /></div>
    <button className="btn" disabled={busy}>{busy ? "Please wait…" : "Reset password"}</button>
    {message && <p className="notice" style={{ marginTop: 14 }}>{message}</p>}
  </form></Layout>;
}
