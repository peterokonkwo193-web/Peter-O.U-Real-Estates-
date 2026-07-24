import { NextRequest, NextResponse } from "next/server";
import { latestProperties } from "@/lib/data/properties";

export async function GET(request: NextRequest) {
  const limit = Number(request.nextUrl.searchParams.get("limit") ?? 8);
  return NextResponse.json(latestProperties(limit));
}
