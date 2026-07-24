import { NextRequest, NextResponse } from "next/server";
import { featuredProperties } from "@/lib/data/properties";

export async function GET(request: NextRequest) {
  const limit = Number(request.nextUrl.searchParams.get("limit") ?? 8);
  return NextResponse.json(featuredProperties(limit));
}
