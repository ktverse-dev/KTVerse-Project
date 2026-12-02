import { Layout } from "@/components/Site";
import ThanujaStorybook from "@/components/ThanujaStorybook";
import { getPublishedContent } from "@/lib/site-content";

export const dynamic = "force-dynamic";

export default async function Thanuja() {
  const content = await getPublishedContent("thanuja");
  return <Layout><ThanujaStorybook content={content} /></Layout>;
}
