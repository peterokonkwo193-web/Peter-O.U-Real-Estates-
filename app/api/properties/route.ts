import { NextRequest, NextResponse } from "next/server";
import { filterProperties, parseFiltersFromSearchParams } from "@/lib/data/query";
import { properties } from "@/lib/data/properties";

export async function GET(request: NextRequest) {
  const filters = parseFiltersFromSearchParams(request.nextUrl.searchParams);
  const result = filterProperties(filters);
  return NextResponse.json(result);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  if (!body?.title || !body?.price) {
    return NextResponse.json({ error: "title and price are required" }, { status: 400 });
  }
  const newProperty = {
    id: `prop-${String(properties.length + 1).padStart(3, "0")}`,
    createdAt: new Date().toISOString(),
    ...body,
  };
  return NextResponse.json(
    {
      message:
        "Demo API: property accepted. Connect a database (see prisma/schema.prisma) to persist new listings.",
      property: newProperty,
    },
    { status: 201 }
  );
}
