import { serveAsset } from "@/lib/serve-asset";
import { SCENE_FILES } from "@/lib/covers";
export const dynamic = "force-static";
export const dynamicParams = false;
export function generateStaticParams() { return SCENE_FILES.map((name) => ({ name })); }
export async function GET(_req: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  return SCENE_FILES.includes(name) ? serveAsset(`static/scenes/${name}`, "public, max-age=86400") : new Response("Not found", { status: 404 });
}
