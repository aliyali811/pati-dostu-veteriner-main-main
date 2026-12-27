"use client";
import { useState, useRef, type FormEvent } from "react";
import {
  PawPrint,
  Phone,
  Heart,
  Menu,
  X,
  Stethoscope,
  Syringe,
  Scissors,
  Smile,
  ScanLine,
  Clock3,
  ShieldCheck,
  CalendarDays,
  Check,
  Bird,
  Dog,
  Cat,
  Plus,
  Minus,
  CheckCircle2,
  MapPin,
} from "lucide-react";

const nav = [
  ["Ana Sayfa", "/"],
  ["Hizmetlerimiz", "/hizmetler"],
  ["Hakkımızda", "/hakkimizda"],
  ["Sıkça Sorulanlar", "/sik-sorulanlar"],
  ["İletişim", "/iletisim"],
];
const services = [
  {
    title: "Genel muayene",
    text: "Küçük bir kontrol, sağlıklı bir geleceğin ilk adımı. Dostunuzu birlikte yakından tanıyalım.",
    icon: Stethoscope,
    color: "peach",
  },
  {
    title: "Aşılama ve koruyucu bakım",
    text: "Karma, kuduz ve iç-dış parazit uygulamalarıyla dostunuza özel bir koruma planı.",
    icon: Syringe,
    color: "mint",
  },
  {
    title: "Kısırlaştırma",
    text: "Muayeneden iyileşme sürecine, her aşamada özenli takip ve size rehberlik.",
    icon: Scissors,
    color: "lilac",
  },
  {
    title: "Diş taşı temizliği",
    text: "Sağlıklı dişler, mutlu öğünler. Ağız ve diş sağlığı için değerlendirme ve bakım.",
    icon: Smile,
    color: "yellow",
  },
  {
    title: "Mikroçip ve pasaport",
    text: "Dostunuzun kimliklendirme ve pasaport işlemleri için kliniğimizden bilgi alın.",
    icon: ScanLine,
    color: "blue",
  },
  {
    title: "Acil telefon desteği",
    text: "Gece de yalnız değilsiniz. Nöbetçi hekimimize telefonla 7/24 ulaşabilirsiniz.",
    icon: Phone,
    color: "peach",
  },
];
const faqs = [
  [
    "Aşı takvimini nasıl planlamalıyım?",
    "Yavru kedi ve köpeklerde temel aşılar birden fazla dozla uygulanır; WSAVA, dozlar arasında 2–4 hafta ve son yavru dozu için en az 16 haftalık yaş önerir. Başlangıç, ek dozlar ve sonraki tekrarlar; yaşa, geçmiş aşılara, sağlık durumuna ve kullanılan ürüne göre hekim tarafından belirlenir. Aşı karnenizi muayeneye getirin.",
  ],
  [
    "Evden çıkmayan kedimin de aşı olması gerekir mi?",
    "Evde yaşam, bulaşıcı hastalıklarla karşılaşma olasılığını tamamen ortadan kaldırmaz. Hekiminiz kedinizin yaşam biçimini ve sağlık geçmişini değerlendirerek hangi aşıların uygun olduğunu belirler.",
  ],
  [
    "Kısırlaştırma için uygun zaman nedir?",
    "Uygun zaman her hayvan için aynı değildir. Tür, ırk, yaş, gelişim ve sağlık durumu birlikte değerlendirilir. Dostunuza uygun operasyon zamanını ve öncesinde gereken kontrolleri muayenede planlayalım.",
  ],
  [
    "İç ve dış parazit uygulamaları aşı mıdır?",
    "Parazit uygulamaları aşı değildir; parazitlerden korunma veya tedavi amacıyla kullanılır. Ürün ve uygulama aralığını hayvanınızın türü, kilosu, yaşı ve yaşam koşullarına göre veteriner hekiminiz belirler.",
  ],
  [
    "İlk randevumuza gelirken ne getirmeliyim?",
    "Varsa aşı karnesini veya pasaportunu, önceki tetkikleri ve kullandığı ilaçların listesini getirin. Kediler ve kuşlar için güvenli taşıma çantası, köpekler için uygun tasma kullanın. Operasyon öncesi hazırlığı hekiminizden öğrenin.",
  ],
  [
    "Kuşlar için de randevu alabilir miyim?",
    "Evet. Kliniğimizde kedi, köpek ve kuşlara bakıyoruz. Randevu formunda tür olarak kuşu seçip yaşadığınız sorunu kısaca anlatabilirsiniz.",
  ],
  [
    "Gece acil bir durumda ne yapmalıyım?",
    "Nöbetçi hekimimize 0224 000 00 00 numarasından telefonla ulaşın. Kliniğe gelmeden önce arayarak durumu anlatın ve yönlendirme alın. Acil durumlarda form yanıtını beklemeyin.",
  ],
  [
    "Formu doldurunca randevum kesinleşir mi?",
    "Form bir randevu isteğidir. İstediğiniz tarih ve saat kesin rezervasyon anlamına gelmez. Talebinize ilişkin iletişim için telefon numaranızı doğru yazın.",
  ],
];

function Brand({ light = false }: { light?: boolean }) {
  return (
    <a
      href="/"
      className={`brand ${light ? "light" : ""}`}
      aria-label="Pati Dostu Veteriner ana sayfa"
    >
      <span className="brand-icon">
        <PawPrint fill="currentColor" strokeWidth={1.3} />
      </span>
      <span>
        <strong>
          pati dostu<span className="brand-dot">.</span>
        </strong>
        <small>VETERİNER KLİNİĞİ</small>
      </span>
    </a>
  );
}

function RequestForm({ contact = false }: { contact?: boolean }) {
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");
  const [receipt, setReceipt] = useState("");
  const result = useRef<HTMLDivElement>(null);
  const today = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Europe/Istanbul",
  }).format(new Date());
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    setMessage("");
    const fields = Object.fromEntries(new FormData(form));
    try {
      const res = await fetch("/api/talepler", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...fields,
          kind: contact ? "iletisim" : "randevu",
          consent: fields.consent === "on",
        }),
      });
      const data = (await res.json()) as { id: string; error?: string };
      if (!res.ok) throw new Error(data.error);
      setReceipt(data.id);
      setStatus("success");
      form.reset();
      setTimeout(() => result.current?.focus(), 0);
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Bağlantı kurulamadı. Lütfen tekrar deneyin.",
      );
      setStatus("error");
    }
  }
  if (status === "success")
    return (
      <div className="form-success" tabIndex={-1} ref={result}>
        <CheckCircle2 size={48} />
        <h2>
          {contact ? "Mesajınız kaydedildi." : "Randevu isteğiniz kaydedildi."}
        </h2>
        <p>
          {contact
            ? "İletişim bilgileriniz ve mesajınız başarıyla kaydedildi."
            : "Bu bir randevu talebidir; tarih ve saatiniz henüz onaylanmadı."}
        </p>
        <p className="receipt">
          Talep numaranız: <strong>{receipt}</strong>
        </p>
        <p>
          Acil bir durum varsa yanıt beklemeden{" "}
          <a href="tel:+902240000000">0224 000 00 00</a> numarasını arayın.
        </p>
        <button className="button secondary" onClick={() => setStatus("idle")}>
          Yeni {contact ? "mesaj" : "talep"} oluştur
        </button>
      </div>
    );
  return (
    <form onSubmit={submit} className="request-form">
      <div className="form-heading">
        <h2>{contact ? "Bize yazın" : "Dostunuz için bir yer ayıralım."}</h2>
        <p>
          {contact
            ? "Sorunuzu ve iletişim bilgilerinizi paylaşın."
            : "Kısa formu doldurun, randevu isteğinizi kaydedelim."}
        </p>
      </div>
      <div className="form-row">
        <div className="field">
          <label htmlFor="name">
            Adınız soyadınız <span>*</span>
          </label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            placeholder="Adınız soyadınız"
            required
            minLength={2}
            maxLength={100}
          />
        </div>
        <div className="field">
          <label htmlFor="phone">
            Telefon numaranız <span>*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="05XX XXX XX XX"
            pattern={"[+0-9\\s\\(\\)\\-]{10,22}"}
            required
          />
        </div>
      </div>
      {!contact && (
        <>
          <div className="form-row">
            <div className="field">
              <label htmlFor="pet">
                Hayvanınızın adı <span>*</span>
              </label>
              <input
                id="pet"
                name="pet"
                placeholder="Minik dostunuzun adı"
                maxLength={100}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="species">
                Türü <span>*</span>
              </label>
              <select id="species" name="species" defaultValue="" required>
                <option value="" disabled>
                  Tür seçin
                </option>
                <option>Kedi</option>
                <option>Köpek</option>
                <option>Kuş</option>
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="field">
              <label htmlFor="date">
                Uygun tarih <span>*</span>
              </label>
              <input id="date" name="date" type="date" min={today} required />
            </div>
            <div className="field">
              <label htmlFor="time">
                Uygun saat aralığı <span>*</span>
              </label>
              <select id="time" name="time" defaultValue="" required>
                <option value="" disabled>
                  Saat seçin
                </option>
                <option>09.00–12.00</option>
                <option>12.00–15.00</option>
                <option>15.00–18.00</option>
              </select>
            </div>
          </div>
        </>
      )}
      <div className="field">
        <label htmlFor="message">
          {contact ? "Mesajınız" : "Şikâyeti / ziyaret nedeniniz"}{" "}
          <span>*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder={
            contact
              ? "Size nasıl yardımcı olabiliriz?"
              : "Dostunuzun neye ihtiyacı var? Kısaca anlatın."
          }
          minLength={5}
          maxLength={2000}
          required
        />
      </div>
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="website">Web sitesi</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <label className="checkbox">
        <input type="checkbox" name="consent" required />
        <span>
          İletişim bilgilerimin bu talebin değerlendirilmesi için kaydedilmesini
          kabul ediyorum. <span className="required">*</span>
        </span>
      </label>
      {status === "error" && (
        <p role="alert" className="form-error">
          {message}
        </p>
      )}
      <button disabled={status === "sending"} className="button" type="submit">
        <CalendarDays size={19} />
        {status === "sending"
          ? "Kaydediliyor…"
          : contact
            ? "Mesajı gönder"
            : "Randevu isteği gönder"}
      </button>
      <p className="form-note">
        {contact
          ? "Acil durumlarda lütfen telefonla ulaşın."
          : "Bu form kesin randevu oluşturmaz. Tarih ve saat ayrıca teyit edilmelidir."}{" "}
        Yıldızlı alanlar zorunludur.
      </p>
    </form>
  );
}

export default function Clinic({ page }: { page: string }) {
  const [menu, setMenu] = useState(false);
  const home = page === "home";
  return (
    <>
      <a className="skip-link" href="#icerik">
        İçeriğe geç
      </a>
      <div className="emergency">
        <div className="container emergency-inner">
          <span>
            <Phone size={17} />
            <strong>ACİL DURUMDA YANINIZDAYIZ</strong>
            <span className="emergency-detail">7/24 nöbetçi hekim</span>
          </span>
          <a
            href="tel:+902240000000"
            aria-label="Acil telefon: 0224 000 00 00, hemen ara"
          >
            0224 000 00 00 <span>Hemen ara</span>
          </a>
        </div>
      </div>
      <header className="header">
        <div className="container header-inner">
          <Brand />
          <nav aria-label="Ana menü" className={menu ? "nav open" : "nav"}>
            {nav.map(([name, href]) => (
              <a
                key={href}
                href={href}
                aria-current={
                  (home && href === "/") || `/${page}` === href
                    ? "page"
                    : undefined
                }
              >
                {name}
              </a>
            ))}
          </nav>
          <a
            className="button nav-cta"
            href="/randevu"
            aria-label="Randevu oluştur"
          >
            <CalendarDays size={18} /> Randevu Oluştur
          </a>
          <button
            className="menu-toggle"
            onClick={() => setMenu(!menu)}
            aria-expanded={menu}
            aria-label={menu ? "Menüyü kapat" : "Menüyü aç"}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main id="icerik">
        {home && (
          <>
            <section className="hero container">
              <div className="hero-copy">
                <div className="eyebrow">
                  <span className="tiny-paw">
                    <PawPrint size={16} />
                  </span>{" "}
                  MAHALLENİZİN VETERİNERİ
                </div>
                <h1>
                  Minik dostlarınız,
                  <br />
                  bizim{" "}
                  <span>
                    büyük
                    <br className="desktop-break" /> ailemiz.
                  </span>
                </h1>
                <p>
                  On yıldır aynı sevgi, her gün aynı özen.
                  <br />
                  Kedi, köpek ve kuş dostlarımızın sağlığı için
                  <br className="desktop-break" /> her adımda yanınızdayız.
                </p>
                <div className="hero-buttons">
                  <a className="button" href="/randevu">
                    <CalendarDays size={19} /> Randevu Oluştur
                  </a>
                  <a className="button secondary" href="/hizmetler">
                    Hizmetlerimizi keşfedin
                  </a>
                </div>
                <div className="hero-footnote">
                  <span className="mini-icons">
                    <Cat size={19} />
                    <Dog size={19} />
                    <Bird size={19} />
                  </span>
                  <span>Her türe özel bakım, her dosta aynı sevgi.</span>
                </div>
              </div>
              <div className="hero-visual">
                <div className="orbit orbit-one" />
                <div className="orbit orbit-two" />
                <span className="hero-spark" aria-hidden="true">
                  ✳
                </span>
                <div className="dog-frame">
                  <img
                    src="/images/dog.jpg"
                    alt="Ağzında sarı bir çiçek taşıyan sevimli golden retriever"
                    fetchPriority="high"
                  />
                </div>
                <div className="love-tag">
                  <Heart fill="currentColor" size={20} /> İyi ki varsın, pati
                  dostum!
                </div>
                <div className="floating-care">
                  <span>
                    <ShieldCheck size={25} />
                  </span>
                  <div>
                    <strong>İçiniz rahat olsun.</strong>
                    <small>Biz buradayız, dostunuz güvende.</small>
                  </div>
                </div>
                <span className="doodle-paw" aria-hidden="true">
                  <PawPrint size={52} strokeWidth={1.4} />
                </span>
              </div>
            </section>
            <section className="trust-strip">
              <div className="container trust-grid">
                <div>
                  <Heart />
                  <span>
                    <strong>10 yıllık komşuluk</strong>
                    <small>Mahallemizde, sevgiyle büyüdük.</small>
                  </span>
                </div>
                <div>
                  <Stethoscope />
                  <span>
                    <strong>İki hekim, ortak bir özen</strong>
                    <small>Her dostumuza yakından ilgi.</small>
                  </span>
                </div>
                <div>
                  <Phone />
                  <span>
                    <strong>7/24 telefon desteği</strong>
                    <small>Gece de nöbetçi hekim yanınızda.</small>
                  </span>
                </div>
              </div>
            </section>
            <section className="section container">
              <div className="section-heading">
                <div>
                  <div className="eyebrow">SAĞLIKLI PATİLER, MUTLU EVLER</div>
                  <h2>
                    İhtiyacı olan bakım,
                    <br />
                    hak ettiği sevgi.
                  </h2>
                </div>
                <a className="text-link" href="/hizmetler">
                  Tüm hizmetlerimiz <Plus size={18} />
                </a>
              </div>
              <div className="service-grid">
                {services.slice(0, 3).map((s) => (
                  <Service key={s.title} service={s} />
                ))}
              </div>
            </section>
            <section className="story-section container">
              <div className="story-photo">
                <img
                  src="/images/cat.jpg"
                  alt="Güneş ışığında dinlenen tekir kedi"
                  loading="lazy"
                />
                <span className="photo-note">
                  <Heart size={17} /> Küçük dostlar, kocaman sevgiler.
                </span>
              </div>
              <div className="story-copy">
                <div className="eyebrow">BİZİM İÇİN BİR HASTADAN FAZLASI</div>
                <h2>
                  Önce tanışırız.
                  <br />
                  Sonra birlikte iyileşiriz.
                </h2>
                <p>
                  Bir bakışın, küçük bir miyavın ne çok şey anlattığını
                  biliyoruz. Pati Dostu’nda dostunuzun sağlığını, sizin içinizin
                  rahat olmasını önemsiyoruz.
                </p>
                <p>
                  İki hekimli kliniğimizde on yıldır kedi, köpek ve kuşlara
                  özenle bakıyoruz. Sorularınızı dinliyor, her adımı birlikte
                  planlıyoruz.
                </p>
                <a className="text-link" href="/hakkimizda">
                  Bizi biraz daha tanıyın <Plus size={18} />
                </a>
              </div>
            </section>
            <section className="guide-banner container">
              <div className="guide-icon">
                <Syringe size={36} />
              </div>
              <div>
                <div className="eyebrow">AKLINIZDAKİ KÜÇÜK SORULAR</div>
                <h2>Aşı zamanı mı, ilk ziyaret mi?</h2>
                <p>
                  Aşı takvimi, kısırlaştırma ve bakım hakkında merak
                  ettikleriniz bir arada.
                </p>
              </div>
              <a className="button secondary" href="/sik-sorulanlar">
                Bakım rehberine göz atın
              </a>
            </section>
            <AppointmentBanner />
          </>
        )}
        {page === "hizmetler" && (
          <>
            <PageIntro
              kicker="HER DOSTUMUZ İÇİN"
              title="Sevgiyle başlayan bakım."
              text="İlk muayeneden koruyucu bakıma, dostunuzun ihtiyaçlarını birlikte planlayalım."
            />
            <section className="container section page-services">
              <div className="service-grid">
                {services.map((s) => (
                  <Service key={s.title} service={s} />
                ))}
              </div>
              <p className="gentle-note">
                Kedi, köpek ve kuş dostlarımız için hizmet veriyoruz. Uygun
                işlem ve bakım planı muayene sonrası belirlenir.
              </p>
            </section>
            <AppointmentBanner />
          </>
        )}
        {page === "hakkimizda" && (
          <>
            <PageIntro
              kicker="TANIŞTIĞIMIZA MEMNUNUZ"
              title="Mahallenizde, dostunuzun yanında."
              text="On yıldır aynı kapı, her gün yeni bir merhaba."
            />
            <section className="container story-section about-story">
              <div className="story-photo">
                <img
                  src="/images/cat.jpg"
                  alt="Rahatça uzanmış tekir bir kedi"
                />
                <span className="photo-note">
                  <PawPrint size={18} /> Pati Dostu Veteriner
                </span>
              </div>
              <div className="story-copy">
                <div className="eyebrow">BİZİ BİR ARAYA GETİREN SEVGİ</div>
                <h2>
                  Küçük bir klinik.
                  <br />
                  Kocaman bir aile.
                </h2>
                <p>
                  Pati Dostu Veteriner, mahallemizde on yıldır hizmet veren iki
                  hekimli bir klinik. Kedi, köpek ve kuş dostlarımızla, onların
                  her hâlini en iyi bilen ailelerini bir arada dinliyoruz.
                </p>
                <p>
                  Muayene sırasında sorularınıza zaman ayırıyor, bakım ve tedavi
                  adımlarını anlaşılır biçimde paylaşıyoruz. Amacımız, dostunuz
                  için birlikte doğru kararları verebilmek.
                </p>
                <div className="about-points">
                  <span>
                    <Check /> Bireysel ihtiyaçlara göre bakım
                  </span>
                  <span>
                    <Check /> Açık ve anlaşılır iletişim
                  </span>
                  <span>
                    <Check /> Gece nöbetçi hekime telefonla ulaşım
                  </span>
                </div>
              </div>
            </section>
            <AppointmentBanner />
          </>
        )}
        {page === "sik-sorulanlar" && (
          <>
            <PageIntro
              kicker="BİRLİKTE DAHA İYİ BAKALIM"
              title="Aklınızdaki sorular, bir arada."
              text="Aşı takviminden ilk ziyarete, dostunuzun bakımı için küçük bir rehber."
            />
            <section className="container faq-layout">
              <aside className="faq-aside">
                <span className="icon-tile mint">
                  <PawPrint size={30} />
                </span>
                <h2>
                  Her dostun
                  <br />
                  ihtiyacı farklıdır.
                </h2>
                <p>
                  Buradaki bilgiler genel bir rehberdir. Dostunuza özel aşı ve
                  bakım planını veteriner hekiminizle oluşturun.
                </p>
                <a href="/randevu" className="button">
                  Randevu Oluştur
                </a>
                <div className="sources">
                  <strong>Rehberin kaynakları</strong>
                  <a
                    href="https://wsava.org/wp-content/uploads/2024/04/WSAVA-Vaccination-guidelines-2024.pdf"
                    target="_blank"
                    rel="noreferrer"
                  >
                    WSAVA Aşı Rehberi (2024)
                  </a>
                  <a
                    href="https://www.aaha.org/resources/2020-aahaaafp-feline-vaccination-guidelines/creating-an-individualized-plan/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    AAHA: Bireysel aşı planı
                  </a>
                  <a
                    href="https://www.avma.org/resources-tools/pet-owners/petcare/spaying-and-neutering"
                    target="_blank"
                    rel="noreferrer"
                  >
                    AVMA: Kısırlaştırma
                  </a>
                </div>
              </aside>
              <div className="faq-list">
                {faqs.map(([q, a], i) => (
                  <details key={q} open={i === 0}>
                    <summary>
                      {q}
                      <Plus className="faq-plus" size={20} />
                      <Minus className="faq-minus" size={20} />
                    </summary>
                    <p>{a}</p>
                  </details>
                ))}
              </div>
            </section>
            <AppointmentBanner />
          </>
        )}
        {(page === "randevu" || page === "iletisim") && (
          <>
            <PageIntro
              kicker={
                page === "randevu"
                  ? "BİRKAÇ KÜÇÜK BİLGİYLE BAŞLAYALIM"
                  : "SESİNİZİ DUYMAK GÜZEL"
              }
              title={
                page === "randevu"
                  ? "Sağlıklı günler için bir ilk adım."
                  : "Size nasıl yardımcı olabiliriz?"
              }
              text={
                page === "randevu"
                  ? "Dostunuzun ihtiyacını ve size uygun zamanı paylaşın."
                  : "Sorularınız için bize yazın ya da telefonla ulaşın."
              }
            />
            <section className="container form-layout">
              <aside className="contact-aside">
                <div className="contact-emergency">
                  <Phone size={27} />
                  <h2>Acil bir durum mu var?</h2>
                  <p>
                    Form yanıtını beklemeyin. Nöbetçi hekimimize gece de
                    telefonla ulaşabilirsiniz.
                  </p>
                  <a href="tel:+902240000000">0224 000 00 00</a>
                  <span>7/24 ACİL TELEFON DESTEĞİ</span>
                </div>
                <div className="contact-info">
                  <div>
                    <PawPrint />
                    <span>
                      <strong>Pati Dostu Veteriner</strong>
                      <p>
                        Kedi, köpek ve kuş dostlarımız için
                        <br />
                        on yıldır mahallenizdeyiz.
                      </p>
                    </span>
                  </div>
                  <div>
                    <Clock3 />
                    <span>
                      <strong>Ziyaretinizi birlikte planlayalım</strong>
                      <p>
                        Formdaki saatler tercih aralıklarıdır. Ziyaret öncesinde
                        saatinizi teyit edin.
                      </p>
                    </span>
                  </div>
                  <div>
                    <MapPin />
                    <span>
                      <strong>Kliniğe ulaşım</strong>
                      <p>Adres ve yol tarifi için bizi arayın.</p>
                    </span>
                  </div>
                </div>
              </aside>
              <RequestForm contact={page === "iletisim"} />
            </section>
          </>
        )}
      </main>
      <footer>
        <div className="container footer-main">
          <div>
            <Brand light />
            <p>
              Minik dostlarınız, bizim büyük ailemiz.
              <br />
              On yıldır sevgiyle, özenle.
            </p>
            <span className="footer-animals">
              <Cat />
              <Dog />
              <Bird />
            </span>
          </div>
          <div>
            <h3>Kliniğimiz</h3>
            <a href="/hakkimizda">Hakkımızda</a>
            <a href="/hizmetler">Hizmetlerimiz</a>
            <a href="/iletisim">İletişim</a>
          </div>
          <div>
            <h3>Dostunuz için</h3>
            <a href="/randevu">Randevu isteği</a>
            <a href="/sik-sorulanlar">Aşı ve bakım rehberi</a>
            <a href="/sik-sorulanlar">Sıkça sorulanlar</a>
          </div>
          <div className="footer-phone">
            <h3>Bir telefon uzağınızdayız</h3>
            <a href="tel:+902240000000">
              <Phone size={20} /> 0224 000 00 00
            </a>
            <p>7/24 nöbetçi hekim telefon desteği</p>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} Pati Dostu Veteriner Kliniği</span>
          <span className="demo-note">
            Örnek eğitim projesi · Telefon numarası temsilidir.
          </span>
          <span>
            Sevgiyle, tüm patiler için <Heart size={14} />
          </span>
        </div>
      </footer>
    </>
  );
}
function Service({ service: s }: { service: (typeof services)[number] }) {
  return (
    <article className="service-card">
      <span className={`icon-tile ${s.color}`}>
        <s.icon size={29} strokeWidth={1.6} />
      </span>
      <h3>{s.title}</h3>
      <p>{s.text}</p>
      <a
        href={
          s.title === "Acil telefon desteği" ? "tel:+902240000000" : "/randevu"
        }
      >
        {s.title === "Acil telefon desteği"
          ? "Hemen arayın"
          : "Randevu isteyin"}
        <Plus size={17} />
      </a>
    </article>
  );
}
function PageIntro({
  kicker,
  title,
  text,
}: {
  kicker: string;
  title: string;
  text: string;
}) {
  return (
    <section className="page-intro">
      <div className="container">
        <div className="eyebrow">{kicker}</div>
        <h1>{title}</h1>
        <p>{text}</p>
        <PawPrint className="intro-paw" size={120} aria-hidden="true" />
      </div>
    </section>
  );
}
function AppointmentBanner() {
  return (
    <section className="appointment-banner">
      <div className="container">
        <div>
          <div className="eyebrow">BİZ TANIŞMAYA HAZIRIZ</div>
          <h2>Bir randevu, çokça ilgi.</h2>
          <p>Dostunuzun sağlığı için ilk adımı birlikte atalım.</p>
        </div>
        <a className="button" href="/randevu">
          <CalendarDays size={20} /> Randevu Oluştur
        </a>
        <PawPrint className="banner-paw" size={165} aria-hidden="true" />
      </div>
    </section>
  );
}
