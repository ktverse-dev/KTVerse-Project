import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-admin";

export async function requireAdmin(request: NextRequest) {
  const authorization = request.headers.get("authorization") || "";
  const token = authorization.startsWith("Bearer ") ? authorization.slice(7) : "";
  if (!token) return { user: undefined, error: NextResponse.json({ error: "Please sign in again." }, { status: 401 }) };
  const { data: authData, error: authError } = await supabaseAdmin.auth.getUser(token);
  if (authError || !authData.user) return { user: undefined, error: NextResponse.json({ error: "Your session is invalid. Please sign in again." }, { status: 401 }) };
  const { data: role, error: roleError } = await supabaseAdmin.from("user_roles").select("role").eq("user_id", authData.user.id).maybeSingle();
  if (roleError || role?.role !== "admin") return { user: undefined, error: NextResponse.json({ error: "Administrator access is required." }, { status: 403 }) };
  return { user: authData.user, error: undefined };
}
