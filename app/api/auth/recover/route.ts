import { NextRequest, NextResponse } from "next/server";
import { createHash } from "crypto";
import { supabaseAdmin } from "@/lib/supabase-admin";

export const runtime = "nodejs";
const hash = (value: string) => createHash("sha256").update(value).digest("hex");

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get("x-nf-client-connection-ip")
      || request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
      || "unknown";
    const bucket = hash(`recover:${ip}`);
    const { data: allowed, error: rateError } = await supabaseAdmin.rpc("ktverse_check_auth_rate_limit", {
      p_bucket_key: bucket, p_limit: 8, p_window_seconds: 900
    });
    if (rateError || allowed !== true) {
      return NextResponse.json({ error: "Too many recovery attempts. Please wait 15 minutes." }, { status: 429 });
    }

    const body = await request.json();
    const username = String(body.username || "").trim().toLowerCase();
    const code = String(body.recoveryCode || "").replace(/-/g, "").trim().toUpperCase();
    const newPassword = String(body.newPassword || "");
    if (!/^[a-z0-9._]{3,30}$/.test(username) || !/^[A-F0-9]{32}$/.test(code)) {
      return NextResponse.json({ error: "Username or recovery code is invalid." }, { status: 400 });
    }
    if (newPassword.length < 10 || newPassword.length > 72) {
      return NextResponse.json({ error: "New password must be between 10 and 72 characters." }, { status: 400 });
    }

    const { data: userId, error: consumeError } = await supabaseAdmin.rpc("ktverse_consume_recovery_code", {
      p_username: username, p_code_hash: hash(code)
    });
    if (consumeError || !userId) {
      return NextResponse.json({ error: "Username or recovery code is invalid, or the code has already been used." }, { status: 400 });
    }
    const { error: updateError } = await supabaseAdmin.auth.admin.updateUserById(userId, { password: newPassword });
    if (updateError) {
      return NextResponse.json({ error: "The code was accepted but the password update failed. Contact the site administrator." }, { status: 500 });
    }
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Unable to reset password. Please try again." }, { status: 500 });
  }
}
