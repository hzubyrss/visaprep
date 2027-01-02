import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function getUpstreamBase(): string {
  const configured =
    process.env.LARAVEL_API_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    (process.env.NODE_ENV === "production"
      ? "https://backend.galkar.com"
      : "http://127.0.0.1:8010");

  return configured.replace(/\/+$/, "");
}

function isRequestHttps(req: NextRequest): boolean {
  const forwardedProto = req.headers.get("x-forwarded-proto");
  if (forwardedProto) {
    return forwardedProto.split(",")[0].trim().toLowerCase() === "https";
  }
  return req.nextUrl.protocol === "https:";
}

function rewriteSetCookie(rawCookie: string, isHttps: boolean): string {
  let cleaned = rawCookie.replace(/;\s*Domain=[^;]*/gi, "");

  if (!isHttps) {
    cleaned = cleaned.replace(/;\s*Secure/gi, "");
    cleaned = cleaned.replace(/;\s*SameSite=None/gi, "; SameSite=Lax");
  }

  return cleaned;
}

const FORWARDED_REQUEST_HEADERS = [
  "accept",
  "accept-language",
  "authorization",
  "content-type",
  "cookie",
  "idempotency-key",
  "user-agent",
  "x-client-type",
  "x-device-id",
  "x-requested-with",
];

async function proxyRequest(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> },
): Promise<NextResponse> {
  const { path } = await context.params;
  const joinedPath = (path || []).join("/");
  const upstreamUrl = `${getUpstreamBase()}/api/v1/${joinedPath}${req.nextUrl.search}`;

  const upstreamHeaders = new Headers();
  for (const name of FORWARDED_REQUEST_HEADERS) {
    const val = req.headers.get(name);
    if (val) {
      upstreamHeaders.set(name, val);
    }
  }

  if (!upstreamHeaders.has("accept")) {
    upstreamHeaders.set("accept", "application/json");
  }

  const forwardedFor = req.headers.get("x-forwarded-for");
  const realIp = req.headers.get("x-real-ip");
  if (forwardedFor) {
    upstreamHeaders.set("x-forwarded-for", forwardedFor);
  }
  if (realIp) {
    upstreamHeaders.set("x-real-ip", realIp);
  }

  const host = req.headers.get("host");
  if (host) {
    upstreamHeaders.set("x-forwarded-host", host);
  }
  upstreamHeaders.set("x-forwarded-proto", isRequestHttps(req) ? "https" : "http");

  const method = req.method.toUpperCase();
  const hasBody = method !== "GET" && method !== "HEAD" && method !== "OPTIONS";
  const body = hasBody ? await req.arrayBuffer() : undefined;

  let upstreamRes: Response;
  try {
    upstreamRes = await fetch(upstreamUrl, {
      method,
      headers: upstreamHeaders,
      body: body && body.byteLength > 0 ? body : undefined,
      redirect: "manual",
      cache: "no-store",
    });
  } catch {
    return NextResponse.json(
      {
        message: "Unable to reach the VisaPrep server. Please try again in a moment.",
        error_code: "UPSTREAM_UNAVAILABLE",
      },
      { status: 502 },
    );
  }

  const responseHeaders = new Headers();
  const contentType = upstreamRes.headers.get("content-type");
  if (contentType) {
    responseHeaders.set("content-type", contentType);
  }
  const contentDisposition = upstreamRes.headers.get("content-disposition");
  if (contentDisposition) {
    responseHeaders.set("content-disposition", contentDisposition);
  }
  const location = upstreamRes.headers.get("location");
  if (location) {
    responseHeaders.set("location", location);
  }
  responseHeaders.set("cache-control", "no-store");

  const isHttps = isRequestHttps(req);
  const rawSetCookies =
    typeof upstreamRes.headers.getSetCookie === "function"
      ? upstreamRes.headers.getSetCookie()
      : [];

  if (rawSetCookies.length > 0) {
    for (const cookieStr of rawSetCookies) {
      responseHeaders.append("set-cookie", rewriteSetCookie(cookieStr, isHttps));
    }
  } else {
    const singleCookie = upstreamRes.headers.get("set-cookie");
    if (singleCookie) {
      responseHeaders.append("set-cookie", rewriteSetCookie(singleCookie, isHttps));
    }
  }

  const responseBody = method === "HEAD" ? null : await upstreamRes.arrayBuffer();
  return new NextResponse(responseBody, {
    status: upstreamRes.status,
    headers: responseHeaders,
  });
}

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> },
) {
  return proxyRequest(req, context);
}

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> },
) {
  return proxyRequest(req, context);
}

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> },
) {
  return proxyRequest(req, context);
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> },
) {
  return proxyRequest(req, context);
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> },
) {
  return proxyRequest(req, context);
}

export async function HEAD(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> },
) {
  return proxyRequest(req, context);
}
