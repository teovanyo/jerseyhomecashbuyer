import { serviceEntries, renderUrlset, xmlResponse } from "@/lib/sitemap";

export const dynamic = "force-static";

export async function GET() {
  return xmlResponse(renderUrlset(serviceEntries()));
}
