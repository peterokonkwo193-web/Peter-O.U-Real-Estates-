import { NextRequest, NextResponse } from "next/server";
import { Inquiry } from "@/lib/types";

// In-memory demo store. Swap for the Inquiry model in prisma/schema.prisma
// once a database is connected — the shape already matches 1:1.
const inquiries: Inquiry[] = [];

export async function GET() {
  return NextResponse.json([...inquiries].reverse());
}

export async function POST(request: NextRequest) {
  const body = await request.json();

  if (!body?.name || !body?.email || !body?.message) {
    return NextResponse.json(
      { error: "name, email and message are required" },
      { status: 400 }
    );
  }

  const inquiry: Inquiry = {
    id: `inq-${Date.now()}`,
    propertyId: body.propertyId,
    name: body.name,
    email: body.email,
    phone: body.phone ?? "",
    message: body.message,
    type: body.type ?? "General",
    status: "New",
    createdAt: new Date().toISOString(),
  };

  inquiries.push(inquiry);

  return NextResponse.json(
    { message: "Inquiry received. Our team will reach out shortly.", inquiry },
    { status: 201 }
  );
}
