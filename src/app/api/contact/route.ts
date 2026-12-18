import { NextResponse } from "next/server";
import { saveMessage } from "@/lib/orders";

const subjects = new Set(["orcamento", "amostra", "encomenda", "apoio", "outro"]);

function clean(value: unknown, max = 2000): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  const name = clean(body.name, 120);
  const email = clean(body.email, 160);
  const phone = clean(body.phone, 40);
  const subjectRaw = clean(body.subject, 20);
  const subject = subjects.has(subjectRaw) ? subjectRaw : "outro";
  const message = clean(body.message, 4000);

  if (name.length < 1 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 5) {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  await saveMessage({
    id: `MSG-${Date.now().toString(36).toUpperCase()}`,
    createdAt: new Date().toISOString(),
    name,
    email,
    phone: phone || undefined,
    subject,
    message,
  });

  return NextResponse.json({ ok: true });
}
