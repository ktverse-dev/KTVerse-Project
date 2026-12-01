import { NextRequest, NextResponse } from "next/server";
import { createHash, randomBytes } from "crypto";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { usernameToAuthEmail } from "@/lib/auth-identity";

export const runtime = "nodejs";

const validUsername = /^[a-z0-9._]{3,30}$/;
const hash = (value: string) => createHash("sha256").update(value).digest("hex");

async function allowed(request: NextRequest, action: string) {
  const ip = request.headers.get("x-nf-client-connection-ip")
    || request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
    || "unknown";
  const key = hash(`${action}:${ip}`);
  const { data, error } = await supabaseAdmin.rpc("ktverse_check_auth_rate_limit", {
    p_bucket_key: key, p_limit: action === "register" ? 5 : 8, p_window_seconds: 900
  });
  return !error && data === true;
}

export async function POST(request: NextRequest) {
  try {
    if (!(await allowed(request, "register"))) {
      return NextResponse.json({ error: "Too many attempts. Please wait 15 minutes and try again." }, { status: 429 });
    }
    const body = await request.json();
    const username = String(body.username || "").trim().toLowerCase();
    const password = String(body.password || "");
    const displayName = String(body.displayName || "").trim();
    const birthday = body.birthday ? String(body.birthday) : null;

    if (!validUsername.test(username)) {
      return NextResponse.json({ error: "Username must be 3–30 characters and use only letters, numbers, dots or underscores." }, { status: 400 });
    }
    if (password.length < 10 || password.length > 72) {
      return NextResponse.json({ error: "Password must be between 10 and 72 characters." }, { status: 400 });
    }
    if (displayName.length < 1 || displayName.length > 40) {
      return NextResponse.json({ error: "Display name must be 1–40 characters." }, { status: 400 });
    }

    const { data: created, error: createError } = await supabaseAdmin.auth.admin.createUser({
      email: usernameToAuthEmail(username),
      password,
      email_confirm: true,
      user_metadata: { display_name: displayName, username }
    });
    if (createError || !created.user) {
      const message = createError?.message || "Unable to create account.";
      const status = /already|exists|registered/i.test(message) ? 409 : 400;
      return NextResponse.json({ error: status === 409 ? "That username is already taken." : message }, { status });
    }

    const userId = created.user.id;
    const { error: profileError } = await supabaseAdmin.from("profiles").insert({
      id: userId, username, display_name: displayName, birthday
    });
    if (profileError) {
      await supabaseAdmin.auth.admin.deleteUser(userId);
      const duplicate = profileError.code === "23505";
      return NextResponse.json({ error: duplicate ? "That username is already taken." : "Could not create your profile. Please try again." }, { status: duplicate ? 409 : 500 });
    }

    const recoveryCodes = Array.from({ length: 8 }, () => {
      const raw = randomBytes(16).toString("hex").toUpperCase();
      return raw.match(/.{1,4}/g)!.join("-");
    });
    const { error: codesError } = await supabaseAdmin.from("recovery_codes").insert(
      recoveryCodes.map(code => ({ user_id: userId, code_hash: hash(code.replace(/-/g, "")) }))
    );
    if (codesError) {
      await supabaseAdmin.auth.admin.deleteUser(userId);
      return NextResponse.json({ error: "Could not set up account recovery. Please try again." }, { status: 500 });
    }

    return NextResponse.json({ userId, recoveryCodes });
  } catch {
    return NextResponse.json({ error: "Unable to complete registration. Please try again." }, { status: 500 });
  }
}
