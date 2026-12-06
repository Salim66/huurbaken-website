import { NextResponse } from "next/server";
import { Resend } from "resend";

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

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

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

  const name = body.name!.trim();
  const email = body.email!.trim();
  const phone = body.phone!.trim();
  const address = body.address!.trim();
  const propertyType = body.propertyType!.trim();
  const units = body.units!.trim();
  const occupancy = body.occupancy!.trim();
  const city = body.city!.trim();
  const notes = (body.notes || "").trim();

  console.info("[huurbaken-inquiry]", {
    receivedAt: new Date().toISOString(),
    name,
    email,
    phone,
    address,
    propertyType,
    units,
    occupancy,
    city,
    notes,
  });

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.INQUIRY_TO_EMAIL;
  const fromEmail = process.env.INQUIRY_FROM_EMAIL || "onboarding@resend.dev";

  if (!apiKey || !toEmail) {
    console.error("[huurbaken-inquiry] Missing RESEND_API_KEY or INQUIRY_TO_EMAIL");
    return NextResponse.json(
      { ok: false, error: "Email service is not configured" },
      { status: 500 },
    );
  }

  const resend = new Resend(apiKey);
  const rows = [
    ["Name", name],
    ["Email", email],
    ["Phone", phone],
    ["Address", address],
    ["City / Region", city],
    ["Property type", propertyType],
    ["Units", units],
    ["Occupancy", occupancy],
    ["Notes", notes || "—"],
  ];

  const html = `
    <h2>New Huurbaken property inquiry</h2>
    <table style="border-collapse:collapse;width:100%;max-width:640px">
      ${rows
        .map(
          ([label, value]) => `
        <tr>
          <td style="padding:8px 10px;border:1px solid #ddd;font-weight:600;width:160px">${escapeHtml(label)}</td>
          <td style="padding:8px 10px;border:1px solid #ddd">${escapeHtml(value)}</td>
        </tr>`,
        )
        .join("")}
    </table>
  `;

  try {
    const { error } = await resend.emails.send({
      from: `Huurbaken <${fromEmail}>`,
      to: [toEmail],
      replyTo: email,
      subject: `Huurbaken inquiry — ${propertyType} in ${city}`,
      html,
      text: rows.map(([label, value]) => `${label}: ${value}`).join("\n"),
    });

    if (error) {
      console.error("[huurbaken-inquiry] Resend error", error);
      return NextResponse.json(
        { ok: false, error: "Failed to send inquiry email" },
        { status: 502 },
      );
    }
  } catch (error) {
    console.error("[huurbaken-inquiry] Resend exception", error);
    return NextResponse.json(
      { ok: false, error: "Failed to send inquiry email" },
      { status: 502 },
    );
  }

  return NextResponse.json({
    ok: true,
    message: "Inquiry received",
  });
}
