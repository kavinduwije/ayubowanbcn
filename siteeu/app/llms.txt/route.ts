export const dynamic = "force-static";
import { llmsText } from "@/lib/llms";
export function GET() {
  return new Response(llmsText(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
