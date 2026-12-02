"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import UsernameSettings from "@/components/UsernameSettings";
type MemberProfile = { username: string | null; display_name: string; created_at: string };
export default function DashboardPanel() {
  const [profile, setProfile] = useState<MemberProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);
  useEffect(() => {
    let active = true;
    async function loadProfile() {
      if (!supabase) { if (active) { setMessage("The account service is not connected."); setLoading(false); } return; }
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { if (active) { setMessage("Please sign in to view your member dashboard."); setLoading(false); } return; }
      const { data: roleData } = await supabase.from("user_roles").select("role").eq("user_id", user.id).maybeSingle();
      if (active) setIsAdmin(roleData?.role === "admin");
      const { data, error } = await supabase.from("profiles").select("username, display_name, created_at").eq("id", user.id).single();
      if (active) {
        if (error) setMessage("We couldn't load your member profile. Please refresh the page.");
        else setProfile(data as MemberProfile);
        setLoading(false);
      }
    }
    loadProfile();
    return () => { active = false; };
  }, []);
  return <main className="pagehead">
    <div className="eyebrow">KTVerse member space</div>
    <h1>{profile ? `Welcome, ${profile.display_name}` : "Your dashboard"}</h1>
    {loading ? <p className="muted">Loading your account…</p> : message ? <div className="notice">{message}</div> : profile ? <>
      <p className="muted">Your personal space in the KTVerse community.</p>
      <div className="cards section">
        <div className="card"><div className="eyebrow">YOUR USERNAME</div><div className="stat">@{profile.username || "member"}</div><p className="muted">Your sign-in ID</p></div>
        <div className="card"><div className="eyebrow">DISPLAY NAME</div><div className="stat">{profile.display_name}</div><p className="muted">Shown to the community</p></div>
        <div className="card"><div className="eyebrow">MEMBER SINCE</div><div className="stat">{new Date(profile.created_at).toLocaleDateString("en-IN", { month: "short", year: "numeric" })}</div><p className="muted">Your KTVerse journey</p></div>
      </div>
      {isAdmin ? <section className="card section"><div className="eyebrow">SITE OWNER</div><h3>KTVerse content control</h3><p className="muted">Edit website text, images and story sections.</p><Link className="btn" href="/dashboard/admin">Open admin editor ↗</Link></section> : null}
      <UsernameSettings />
      <section className="card section"><h3>Explore KTVerse</h3><p className="muted">Stay connected with the community and the latest updates.</p>
        <p><Link className="btn" href="/community">Visit community</Link>　<Link className="btn ghost" href="/updates">View updates</Link></p>
      </section>
    </> : null}
  </main>;
}
