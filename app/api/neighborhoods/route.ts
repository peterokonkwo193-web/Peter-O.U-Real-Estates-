import { NextRequest, NextResponse } from "next/server";
import { neighborhoods } from "@/lib/data/neighborhoods";

export async function GET(request: NextRequest) {
  const city = request.nextUrl.searchParams.get("city");
  const result = city ? neighborhoods.filter((n) => n.city === city) : neighborhoods;
  return NextResponse.json(result);
}
