import { siteConfig } from "../../data/site";

export function GET() {
  const body = [
    `Contact: mailto:security@${new URL(siteConfig.baseUrl).hostname}`,
    `Contact: mailto:${siteConfig.email}`,
    "Expires: 2027-04-09T00:00:00.000Z",
    "Preferred-Languages: es, en",
    `Canonical: ${siteConfig.baseUrl}/.well-known/security.txt`,
    `Policy: ${siteConfig.baseUrl}/#seguridad`,
    `Hiring: ${siteConfig.baseUrl}/#contacto`,
  ].join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
