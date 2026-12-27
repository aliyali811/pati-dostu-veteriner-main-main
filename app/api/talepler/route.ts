import { getDb } from "../../../db";
import { requests } from "../../../db/schema";
export async function POST(request: Request) {
  if (request.headers.get("origin") !== new URL(request.url).origin)
    return Response.json({ error: "İstek doğrulanamadı." }, { status: 403 });
  try {
    const raw = await request.text();
    if (raw.length > 12000)
      return Response.json({ error: "Mesajınız çok uzun." }, { status: 413 });
    const data = JSON.parse(raw);
    const value = (key: string) =>
      typeof data[key] === "string" ? data[key].trim() : "";
    if (value("website"))
      return Response.json({ error: "İstek doğrulanamadı." }, { status: 400 });
    const kind = value("kind"),
      name = value("name"),
      phone = value("phone"),
      message = value("message");
    if (
      !["randevu", "iletisim"].includes(kind) ||
      name.length < 2 ||
      name.length > 100 ||
      !/^[+\d\s()-]{10,22}$/.test(phone) ||
      phone.replace(/\D/g, "").length < 10 ||
      phone.replace(/\D/g, "").length > 15 ||
      message.length < 5 ||
      message.length > 2000 ||
      data.consent !== true
    )
      return Response.json(
        {
          error:
            "Lütfen adınızı, geçerli telefon numaranızı, en az 5 karakterlik mesajınızı ve onay alanını kontrol edin.",
        },
        { status: 400 },
      );
    if (kind === "randevu") {
      const today = new Intl.DateTimeFormat("sv-SE", {
        timeZone: "Europe/Istanbul",
      }).format(new Date());
      const date = value("date");
      if (
        !value("pet") ||
        value("pet").length > 100 ||
        !["Kedi", "Köpek", "Kuş"].includes(value("species")) ||
        !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
        Number.isNaN(Date.parse(date)) ||
        new Date(date).toISOString().slice(0, 10) !== date ||
        date < today ||
        !["09.00–12.00", "12.00–15.00", "15.00–18.00"].includes(value("time"))
      )
        return Response.json(
          {
            error:
              "Hayvanınızın bilgilerini ve uygun tarih ile saati kontrol edin.",
          },
          { status: 400 },
        );
    }
    const id = crypto.randomUUID();
    await getDb()
      .insert(requests)
      .values({
        id,
        kind,
        name,
        phone,
        message,
        pet: kind === "randevu" ? value("pet") : null,
        species: kind === "randevu" ? value("species") : null,
        date: kind === "randevu" ? value("date") : null,
        time: kind === "randevu" ? value("time") : null,
        createdAt: new Date().toISOString(),
      });
    return Response.json({ id: id.slice(0, 8).toUpperCase() }, { status: 201 });
  } catch {
    return Response.json(
      {
        error:
          "Talebiniz kaydedilemedi. Lütfen tekrar deneyin veya bizi arayın.",
      },
      { status: 500 },
    );
  }
}
