import { serveAsset } from "@/lib/serve-asset";
import { COVER_ART } from "@/lib/covers";
export const dynamic = "force-static";
export const dynamicParams = false;
const FILES = COVER_ART.map((slug) => `${slug}.jpg`);
export function generateStaticParams() { return FILES.map((name) => ({ name })); }
export async function GET(_req: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  return FILES.includes(name) ? serveAsset(`static/covers/${name}`, "public, max-age=86400") : new Response("Not found", { status: 404 });
}
