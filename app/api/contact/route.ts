export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const { name, email, message, website } = body ?? {};
  if (website) return Response.json({ ok: true }); // spam trap
  const valid = [name, email, message].every((v) => typeof v === "string" && v.trim()) && message.length <= 5000;
  if (!valid) return Response.json({ error: "Invalid input" }, { status: 400 });

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!key || !to) return Response.json({ error: "Not configured" }, { status: 503 });

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: "Portfolio <onboarding@resend.dev>",
      to,
      reply_to: email,
      subject: `Portfolio message from ${name.slice(0, 100)}`,
      text: `${message}\n\nFrom: ${name} <${email}>`,
    }),
  });
  return res.ok ? Response.json({ ok: true }) : Response.json({ error: "Send failed" }, { status: 502 });
}
