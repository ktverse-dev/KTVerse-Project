import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { usernameToAuthEmail } from "@/lib/auth-identity";

export const runtime = "nodejs";

export async function PATCH(request: NextRequest) {
  const authHeader = request.headers.get("authorization") || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : "";
  if (!token) return NextResponse.json({ error: "Please sign in again." }, { status: 401 });

  const { data: authData, error: authError } = await supabaseAdmin.auth.getUser(token);
  if (authError || !authData.user) return NextResponse.json({ error: "Your session is invalid. Please sign in again." }, { status: 401 });

  try {
    const body = await request.json();
    const username = String(body.username || "").trim().toLowerCase();
    if (!/^[a-z0-9._]{3,30}$/.test(username)) {
      return NextResponse.json({ error: "Username must be 3–30 characters and use only letters, numbers, dots or underscores." }, { status: 400 });
    }
    const userId = authData.user.id;
    const { data: existing, error: lookupError } = await supabaseAdmin.from("profiles").select("id").ilike("username", username).neq("id", userId).maybeSingle();
    if (lookupError) return NextResponse.json({ error: "Could not check username availability." }, { status: 500 });
    if (existing) return NextResponse.json({ error: "That username is already taken." }, { status: 409 });

    const oldEmail = authData.user.email;
    const newEmail = usernameToAuthEmail(username);
    const { error: authUpdateError } = await supabaseAdmin.auth.admin.updateUserById(userId, { email: newEmail, email_confirm: true });
    if (authUpdateError) return NextResponse.json({ error: "Could not update username. It may already be taken." }, { status: 409 });

    const { error: profileError } = await supabaseAdmin.from("profiles").update({ username }).eq("id", userId);
    if (profileError) {
      if (oldEmail) await supabaseAdmin.auth.admin.updateUserById(userId, { email: oldEmail, email_confirm: true });
      return NextResponse.json({ error: "Could not save the new username. Please try again." }, { status: 500 });
    }
    return NextResponse.json({ success: true, username });
  } catch {
    return NextResponse.json({ error: "Unable to update username." }, { status: 500 });
  }
}
