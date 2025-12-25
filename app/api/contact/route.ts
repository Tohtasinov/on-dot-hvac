import { NextResponse } from "next/server";

function isEmail(s: string) {
  return s.includes("@") && s.includes(".");
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const name = String(body?.name ?? "").trim();
    const phone = String(body?.phone ?? "").trim();
    const email = String(body?.email ?? "").trim();
    const service = String(body?.service ?? "").trim();
    const details = String(body?.details ?? "").trim();

    const okName = name.length >= 2;
    const okDetails = details.length >= 10;
    const okContact = phone.length >= 7 || isEmail(email);

    if (!okName || !okDetails || !okContact) {
      return NextResponse.json(
        { ok: false, error: "Validation error. Fill name, details, and phone or email." },
        { status: 400 }
      );
    }

    console.log("New contact request", {
      name,
      phone,
      email,
      service,
      details,
      at: new Date().toISOString(),
    });

    return NextResponse.json({ ok: true });
  } catch (e: any) {
    return NextResponse.json(
      { ok: false, error: "Server error" },
      { status: 500 }
    );
  }
}
