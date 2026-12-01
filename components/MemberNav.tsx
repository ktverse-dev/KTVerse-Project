"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function MemberNav() {
  const [signedIn, setSignedIn] = useState(false);
  const [checked, setChecked] = useState(false);
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  useEffect(() => {
    if (!supabase) { setChecked(true); return; }
    supabase.auth.getSession().then(({ data }) => { setSignedIn(Boolean(data.session)); setChecked(true); });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSignedIn(Boolean(session)); setChecked(true);
    });
    return () => subscription.unsubscribe();
  }, []);
  async function signOut() {
    if (!supabase) return;
    setBusy(true);
    const { error } = await supabase.auth.signOut();
    setBusy(false);
    if (!error) { setSignedIn(false); router.push("/"); router.refresh(); }
  }
  return <nav className="navlinks">
    <Link href="/#stories">STORIES</Link><Link href="/community">COMMUNITY</Link><Link href="/updates">UPDATES</Link>
    {!checked ? null : signedIn ? <>
      <Link href="/dashboard" className="gold">MY ACCOUNT ↗</Link>
      <button type="button" className="nav-action" onClick={signOut} disabled={busy}>{busy ? "SIGNING OUT…" : "SIGN OUT"}</button>
    </> : <Link href="/login" className="gold">SIGN IN ↗</Link>}
  </nav>;
}
