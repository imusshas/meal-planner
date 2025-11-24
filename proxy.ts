import { NextResponse, type NextRequest } from "next/server";

export async function proxy(request: NextRequest) {
  // your middleware stuff here
  const headers = new Headers(request.headers); // clone original headers
  headers.set("x-url", request.url); // append your own header

  return NextResponse.next({
    request: {
      headers, // do NOT override anything else
    },
  });
}
