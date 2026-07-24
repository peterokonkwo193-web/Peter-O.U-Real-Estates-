import { NextRequest, NextResponse } from "next/server";
import { filterProperties, parseFiltersFromSearchParams } from "@/lib/data/query";

export async function GET(request: NextRequest) {
  const filters = parseFiltersFromSearchParams(request.nextUrl.searchParams);
  const result = filterProperties({ ...filters, pageSize: filters.pageSize ?? 20 });
  return NextResponse.json(result);
}
