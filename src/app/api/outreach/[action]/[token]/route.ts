import { NextRequest, NextResponse } from "next/server";

const BACKEND_BASE = (
  process.env.NEXT_PUBLIC_API_URL ||
  process.env.BACKEND_API_URL ||
  "https://backend.galkar.com/api/v1"
)
  .replace(/\/api\/v1\/?$/, "")
  .replace(/\/+$/, "");

async function proxyOutreach(
  req: NextRequest,
  context: { params: Promise<{ action: string; token: string }> }
) {
  const { action, token } = await context.params;
  if (!["open", "click", "unsubscribe"].includes(action) || !token) {
    return new NextResponse("Not Found", { status: 404 });
  }

  const search = req.nextUrl.search || "";
  const upstreamUrl = `${BACKEND_BASE}/api/v1/outreach/${encodeURIComponent(action)}/${encodeURIComponent(token)}${search}`;

  try {
    if (action === "click") {
      const upstream = await fetch(upstreamUrl, {
        method: "GET",
        redirect: "manual",
        cache: "no-store",
        headers: {
          "User-Agent": req.headers.get("user-agent") || "VisaPrepAI-Outreach-Proxy",
        },
      });
      const location = upstream.headers.get("location") || "https://visaprepai.com/register";
      return NextResponse.redirect(location, 302);
    }

    const upstream = await fetch(upstreamUrl, {
      method: req.method === "POST" ? "POST" : "GET",
      cache: "no-store",
      headers: {
        "User-Agent": req.headers.get("user-agent") || "VisaPrepAI-Outreach-Proxy",
      },
    });

    const body = await upstream.arrayBuffer();
    const contentType =
      upstream.headers.get("content-type") ||
      (action === "open" ? "image/gif" : "text/html; charset=UTF-8");

    return new NextResponse(body, {
      status: upstream.status,
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
        "X-Robots-Tag": "noindex, nofollow",
      },
    });
  } catch {
    if (action === "click") {
      return NextResponse.redirect("https://visaprepai.com/register", 302);
    }
    return new NextResponse("", { status: 200 });
  }
}

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ action: string; token: string }> }
) {
  return proxyOutreach(req, context);
}

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ action: string; token: string }> }
) {
  return proxyOutreach(req, context);
}
