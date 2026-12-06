import { NextResponse } from "next/server";

type InquiryBody = {
  name?: string;
  email?: string;
  phone?: string;
  address?: string;
  propertyType?: string;
  units?: string;
  occupancy?: string;
  city?: string;
  notes?: string;
  consent?: boolean;
};

export async function POST(request: Request) {
  let body: InquiryBody;

  try {
    body = (await request.json()) as InquiryBody;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const required = [
    body.name,
    body.email,
    body.phone,
    body.address,
    body.propertyType,
    body.units,
    body.occupancy,
    body.city,
  ];

  if (required.some((value) => !value || String(value).trim() === "") || !body.consent) {
    return NextResponse.json(
      { ok: false, error: "Missing required fields" },
      { status: 400 },
    );
  }

  // Demo capture — wire to CRM/email (Resend, HubSpot, etc.) before production.
  console.info("[huurbaken-inquiry]", {
    receivedAt: new Date().toISOString(),
    ...body,
  });

  return NextResponse.json({
    ok: true,
    message: "Inquiry received",
  });
}
