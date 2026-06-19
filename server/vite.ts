// worker/vite.ts
import { getAssetFromKV } from '@cloudflare/kv-asset-handler';
import { nanoid } from 'nanoid';

/**
 * Logs server messages with timestamp
 */
export function log(message: string, source = 'worker') {
  const formattedTime = new Date().toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });
  console.log(`${formattedTime} [${source}] ${message}`);
}

/**
 * Handles SPA requests in Cloudflare Workers
 */
export async function handleRequest(event: FetchEvent) {
  try {
    // Try serving static asset from KV
    const asset = await getAssetFromKV(event);
    return asset;
  } catch (err) {
    // Not found in KV, fallback to index.html for SPA routing
    log(`Serving index.html fallback for ${event.request.url}`);

    const indexHtml = await getAssetFromKV(event, {
      mapRequestToAsset: (req) => new Request('/index.html', req),
    });

    // Optionally append cache-busting query in dev
    let htmlText = await indexHtml.text();
    htmlText = htmlText.replace(
      `src="/src/main.tsx"`,
      `src="/src/main.tsx?v=${nanoid()}"`
    );

    return new Response(htmlText, {
      headers: { 'Content-Type': 'text/html' },
    });
  }
}
