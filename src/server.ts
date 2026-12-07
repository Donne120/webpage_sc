import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!body.includes('"unhandled":true') || !body.includes('"message":"HTTPError"')) {
    return response;
  }

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

// www.studentcompanionai.rw used to serve the institution dashboard, which now
// lives at portal.studentcompanionai.rw. Pages this website has go to the bare
// domain; every other path (old dashboard links: /login, /accept-invite, ...)
// goes to the same path on the portal, so saved links and old emails keep working.
const OLD_DASHBOARD_HOST = "www.studentcompanionai.rw";
const SITE_ORIGIN = "https://studentcompanionai.rw";
const PORTAL_ORIGIN = "https://portal.studentcompanionai.rw";
const SITE_PATHS = new Set(["/", "/about", "/services", "/team", "/contact"]);

function redirectOldDashboardHost(request: Request): Response | undefined {
  const url = new URL(request.url);
  const host = (request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? url.host)
    .split(",")[0]
    .trim()
    .toLowerCase();
  if (host !== OLD_DASHBOARD_HOST) return undefined;
  const path = url.pathname.replace(/\/+$/, "") || "/";
  const origin = SITE_PATHS.has(path) ? SITE_ORIGIN : PORTAL_ORIGIN;
  return Response.redirect(origin + url.pathname + url.search, 308);
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    const redirect = redirectOldDashboardHost(request);
    if (redirect) return redirect;
    try {
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      return await normalizeCatastrophicSsrResponse(response);
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
