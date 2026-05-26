import { NextResponse, type NextRequest } from "next/server";

export function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const callbackParams = {
    code: searchParams.get("code"),
    state: searchParams.get("state"),
    error: searchParams.get("error"),
    errorDescription: searchParams.get("error_description"),
  };

  if (callbackParams.error) {
    return NextResponse.redirect(
      new URL("/connect?amazon_status=error", request.url),
    );
  }

  if (callbackParams.code) {
    return NextResponse.redirect(
      new URL("/dashboard?amazon_status=received", request.url),
    );
  }

  return NextResponse.redirect(
    new URL("/connect?amazon_status=missing", request.url),
  );
}
