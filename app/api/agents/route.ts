import { NextResponse } from "next/server";
import { agents } from "@/lib/data/agents";

export async function GET() {
  return NextResponse.json(agents);
}
