import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { requireAdmin } from "@/lib/admin-auth";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const access = await requireAdmin(request);
  if (access.error) return access.error;
  try {
    const form = await request.formData();
    const file = form.get("file");
    if (!(file instanceof File)) return NextResponse.json({ error: "Choose an image first." }, { status: 400 });
    const allowed = ["image/jpeg", "image/png", "image/webp", "image/gif"];
    if (!allowed.includes(file.type) || file.size > 10 * 1024 * 1024)
      return NextResponse.json({ error: "Use JPG, PNG, WEBP or GIF up to 10 MB." }, { status: 400 });
    const extension = file.type === "image/jpeg" ? "jpg" : file.type.split("/")[1];
    const path = `admin/${randomUUID()}.${extension}`;
    const { error } = await supabaseAdmin.storage.from("site-media").upload(path, file, { contentType: file.type, upsert: false });
    if (error) return NextResponse.json({ error: "Image upload failed. Check the site-media bucket migration." }, { status: 500 });
    const { data } = supabaseAdmin.storage.from("site-media").getPublicUrl(path);
    return NextResponse.json({ url: data.publicUrl });
  } catch {
    return NextResponse.json({ error: "Unable to upload this image." }, { status: 500 });
  }
}
