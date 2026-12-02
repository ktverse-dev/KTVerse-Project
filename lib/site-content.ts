import { supabaseAdmin } from "@/lib/supabase-admin";

export type SiteContentBlock = {
  id: string; page_key: string; block_key: string; title: string; eyebrow: string;
  body: string; image_url: string | null; sort_order: number; published: boolean;
};

export async function getPublishedContent(pageKey: string): Promise<SiteContentBlock[]> {
  const { data, error } = await supabaseAdmin.from("site_content").select("*")
    .eq("page_key", pageKey).eq("published", true).order("sort_order");
  if (error) return [];
  return (data || []) as SiteContentBlock[];
}
