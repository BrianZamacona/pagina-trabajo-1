const requiredHeaders = [
  "content-security-policy",
  "strict-transport-security",
  "x-content-type-options",
  "referrer-policy",
  "permissions-policy",
];

const url = process.env.SITE_URL;

if (!url) {
  console.error("Missing SITE_URL environment variable.");
  process.exit(1);
}

const response = await fetch(url, { method: "GET", redirect: "follow" });
if (!response.ok) {
  console.error(`Failed to request ${url}. Status: ${response.status}`);
  process.exit(1);
}

const missing = requiredHeaders.filter((header) => !response.headers.get(header));

if (missing.length > 0) {
  console.error(`Missing security headers on ${url}: ${missing.join(", ")}`);
  process.exit(1);
}

console.log(`Security headers validated on ${url}.`);
for (const header of requiredHeaders) {
  console.log(`${header}: ${response.headers.get(header)}`);
}
