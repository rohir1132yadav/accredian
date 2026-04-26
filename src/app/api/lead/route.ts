import { NextResponse } from "next/server";

type LeadPayload = {
  name?: string;
  email?: string;
  company?: string;
  teamSize?: string;
};

export async function POST(request: Request) {
  const body = (await request.json()) as LeadPayload;

  if (!body.name || !body.email || !body.company || !body.teamSize) {
    return NextResponse.json(
      { success: false, message: "Please fill all required fields." },
      { status: 400 },
    );
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(body.email)) {
    return NextResponse.json(
      { success: false, message: "Please provide a valid email address." },
      { status: 400 },
    );
  }

  return NextResponse.json({
    success: true,
    message: "Thanks! Our team will reach out within 24 hours.",
    lead: body,
  });
}
