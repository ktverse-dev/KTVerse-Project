import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { requireAdmin } from "@/lib/admin-auth";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const access = await requireAdmin(request);
  if (access.error) return access.error;
  const { data, error } = await supabaseAdmin.from("site_content").select("*").order("page_key").order("sort_order");
  if (error) return NextResponse.json({ error: "Unable to load website content." }, { status: 500 });
  return NextResponse.json({ items: data || [] });
}

export async function POST(request: NextRequest) {
  const access = await requireAdmin(request);
  if (access.error) return access.error;
  try {
    const body = await request.json();
    const page_key = String(body.page_key || "").trim().toLowerCase();
    const block_key = String(body.block_key || "").trim().toLowerCase();
    const title = String(body.title || "").trim();
    const eyebrow = String(body.eyebrow || "").trim();
    const content = String(body.body || "");
    const image_url = body.image_url ? String(body.image_url).trim() : null;
    const sort_order = Number.isFinite(Number(body.sort_order)) ? Number(body.sort_order) : 0;
    const published = body.published !== false;
    if (!/^[a-z0-9-]{1,40}$/.test(page_key) || !/^[a-z0-9-]{1,80}$/.test(block_key))
      return NextResponse.json({ error: "Use lowercase letters, numbers and hyphens for page and block IDs." }, { status: 400 });
    if (title.length > 160 || eyebrow.length > 100 || content.length > 12000 || (image_url && image_url.length > 2000))
      return NextResponse.json({ error: "One or more fields are too long." }, { status: 400 });
    const { data, error } = await supabaseAdmin.from("site_content").upsert(
      { page_key, block_key, title, eyebrow, body: content, image_url, sort_order, published, updated_at: new Date().toISOString() },
      { onConflict: "page_key,block_key" }
    ).select("*").single();
    if (error) return NextResponse.json({ error: "Could not save this content block." }, { status: 500 });
    return NextResponse.json({ item: data });
  } catch {
    return NextResponse.json({ error: "Invalid content request." }, { status: 400 });
  }
}

export async function DELETE(request: NextRequest) {
  const access = await requireAdmin(request);
  if (access.error) return access.error;
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Content ID is required." }, { status: 400 });
  const { error } = await supabaseAdmin.from("site_content").delete().eq("id", id);
  if (error) return NextResponse.json({ error: "Could not delete this content block." }, { status: 500 });
  return NextResponse.json({ success: true });
}
