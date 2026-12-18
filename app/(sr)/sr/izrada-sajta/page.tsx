import type { Metadata } from "next";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { enNav, enSections } from "@/lib/i18n";
import { SR_BASE, SR_CARE_MONTHLY, WEEKS, LANG_EXTRA } from "@/lib/pricing";
import { INSTAGRAM_URL } from "@/components/instagram-button";

/**
 * Sırpça (Latin) fiyat sayfası: "Koliko košta izrada sajta u Srbiji?"
 * Arnavutça /sq/dizajn-web sayfasının kalıbı. Fiyatlar lib/pricing.ts SR_BASE'den gelir
 * (Sırbistan piyasasına göre ayarlı, Aralık 2026).
 */

const SITE = "https://woodstonestudio.com";
const PATH = "/sr/izrada-sajta";
const PUBLISHED = "2026-12-18";
const PRICES_AS_OF = "2026-12-18";
const PRICES_AS_OF_LABEL = "decembar 2026";

type K = keyof typeof SR_BASE;
const eur = (n: number) => `${n.toLocaleString("de-DE")} €`;
const range = (k: K) => `${SR_BASE[k].min.toLocaleString("de-DE")}–${eur(SR_BASE[k].max)}`;
// Sırpça çoğul: son sayı 2–4 ile bitiyorsa (12–14 hariç) "nedelje", diğerlerinde "nedelja"
const nedelja = (n: number) => (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? "nedelje" : "nedelja");
const weeks = (k: K) => `${WEEKS[k].min}–${WEEKS[k].max} ${nedelja(WEEKS[k].max)}`;

const ROWS: { k: K; name: string; note: string; from?: boolean }[] = [
  { k: "landing", name: "Prezentacioni sajt", note: "1–5 stranica, za firmu, proizvod ili uslugu" },
  { k: "corporate", name: "Poslovni sajt", note: "usluge, o nama, galerija, kontakt, blog" },
  { k: "ecommerce", name: "Online prodavnica", note: "proizvodi, korpa, online plaćanje" },
  { k: "booking", name: "Online zakazivanje", note: "za frizerske i kozmetičke salone, teretane, restorane" },
  { k: "mobile", name: "Mobilna aplikacija (iOS i Android)", note: "objavljena na App Store i Google Play", from: true },
];

const ANSWER = `Od decembra 2026, kod WoodstoneStudio prezentacioni sajt košta ${range("landing")}, poslovni sajt ${range("corporate")}, online prodavnica ${range("ecommerce")}, a sistem za online zakazivanje ${range("booking")}. Mobilne aplikacije počinju od ${eur(SR_BASE.mobile.min)}. Plaćanje je 50% na početku i 50% kada sajt bude objavljen; konačnu cenu dajemo u pisanoj ponudi nakon razgovora o projektu.`;

const FAQ: { q: string; a: string }[] = [
  {
    q: "Koliko košta jednostavan sajt u Srbiji?",
    a: `Kod WoodstoneStudio prezentacioni sajt sa 1–5 stranica košta ${range("landing")} i objavljuje se za ${weeks("landing")}.`,
  },
  {
    q: "Koliko košta online prodavnica?",
    a: `${range("ecommerce")}, u zavisnosti od broja proizvoda i načina plaćanja. Rok je ${weeks("ecommerce")}.`,
  },
  {
    q: "Da li postoje mesečni ili godišnji troškovi?",
    a: `Dizajn i izrada se plaćaju jednom. Svake godine plaćaju se samo domen i hosting. Održavanje je opciono: ${SR_CARE_MONTHLY.min}–${eur(SR_CARE_MONTHLY.max)} mesečno.`,
  },
  {
    q: "Koliko košta dodatni jezik?",
    a: `Svaki dodatni jezik (na primer engleski za strane goste) dodaje oko ${Math.round(LANG_EXTRA * 100)}% na osnovnu cenu.`,
  },
  {
    q: "Da li radite sa firmama van Beograda?",
    a: "Da. Naš tim živi u Srbiji i radi sa firmama iz Beograda, Novog Sada, Niša i cele Srbije, kao i iz inostranstva. Ceo posao se obavlja online: dogovor, praćenje izrade i predaja sajta.",
  },
  {
    q: "Na kom jeziku komuniciramo?",
    a: "Online sastanke držimo na engleskom. Na poruke i mejlove možete pisati i na srpskom, a mi odgovaramo na srpskom ili engleskom. Vaš sajt može biti na srpskom (latinica ili ćirilica) i na drugim jezicima.",
  },
  {
    q: "Kako da vas kontaktiram?",
    a: "Pišite nam na info@woodstonestudio.com ili na Instagramu (@woodstonestudio35).",
  },
];

export const metadata: Metadata = {
  title: "Koliko košta izrada sajta u Srbiji? Cene 2026",
  description: `Cene izrade sajta kod WoodstoneStudio u Srbiji: prezentacioni sajt od ${eur(SR_BASE.landing.min)}, poslovni sajt od ${eur(SR_BASE.corporate.min)}, online prodavnica od ${eur(SR_BASE.ecommerce.min)}. Rokovi, godišnji troškovi i šta je uključeno.`,
  alternates: { canonical: PATH },
  openGraph: {
    title: "Koliko košta izrada sajta u Srbiji? Cene 2026",
    url: SITE + PATH,
    siteName: "WoodstoneStudio",
    locale: "sr_RS",
    type: "article",
    images: [{ url: "/og-cover.jpg", width: 1200, height: 630, alt: "WoodstoneStudio — izrada sajtova" }],
  },
};

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE}${PATH}#webpage`,
      url: SITE + PATH,
      name: "Koliko košta izrada sajta u Srbiji? Cene 2026",
      inLanguage: "sr",
      datePublished: PUBLISHED,
      dateModified: PUBLISHED,
      abstract: ANSWER,
      author: { "@id": `${SITE}/#organization` },
      publisher: { "@id": `${SITE}/#organization` },
    },
    {
      "@type": "Service",
      serviceType: "Izrada i dizajn sajtova",
      provider: { "@id": `${SITE}/#organization` },
      areaServed: { "@type": "Country", name: "Serbia" },
      offers: ROWS.map((r) => ({
        "@type": "Offer",
        name: r.name,
        priceSpecification: {
          "@type": "PriceSpecification",
          priceCurrency: "EUR",
          minPrice: SR_BASE[r.k].min,
          ...(r.from ? {} : { maxPrice: SR_BASE[r.k].max }),
          validFrom: PRICES_AS_OF,
        },
      })),
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

const H2 = "mt-16 text-2xl font-light tracking-tight text-bone sm:text-3xl";
const P = "mt-5 text-[17px] leading-[1.75] text-gray-warm";
const LINK = "text-bone underline underline-offset-4";

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Nav t={enNav} />
      <main>
        <article className="mx-auto max-w-3xl px-6 pb-24 pt-36 lg:pb-32 lg:pt-44">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-bone-dim">Izrada sajtova · Srbija</p>
          <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-gray-warm">
            Autor:{" "}
            <a href="/en/about" rel="author" className="text-bone-dim underline-offset-4 hover:underline">WoodstoneStudio</a>
            {" · "}Objavljeno: <time dateTime={PUBLISHED}>18. decembra 2026.</time>
            {" · "}Cene: <time dateTime={PRICES_AS_OF}>{PRICES_AS_OF_LABEL}</time>
          </p>

          <h1 className="mt-6 text-[34px] font-light leading-[1.12] tracking-tightest text-bone sm:text-[44px]">
            Koliko košta izrada sajta u Srbiji?
          </h1>
          <p className="mt-8 text-[19px] leading-[1.7] text-bone">{ANSWER}</p>

          <h2 className={H2}>Cene po vrsti projekta</h2>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full border-collapse text-left text-[15px]">
              <thead>
                <tr className="border-b border-line font-mono text-[11px] uppercase tracking-[0.16em] text-bone-dim">
                  <th className="py-3 pr-4 font-normal">Projekat</th>
                  <th className="py-3 pr-4 font-normal">Cena</th>
                  <th className="py-3 font-normal">Rok</th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map((r) => (
                  <tr key={r.k} className="border-b border-line align-top">
                    <td className="py-4 pr-4">
                      <span className="text-bone">{r.name}</span>
                      <span className="mt-1 block text-[13px] text-gray-warm">{r.note}</span>
                    </td>
                    <td className="whitespace-nowrap py-4 pr-4 text-bone">
                      {r.from ? `od ${eur(SR_BASE[r.k].min)}` : range(r.k)}
                    </td>
                    <td className="whitespace-nowrap py-4 text-gray-warm">{weeks(r.k)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-[14px] leading-[1.6] text-gray-warm">
            Orijentacione cene za sajt na jednom jeziku. Svaki dodatni jezik dodaje oko {Math.round(LANG_EXTRA * 100)}%.
          </p>

          <h2 className={H2}>Šta je uključeno</h2>
          <ul className="mt-5 list-disc space-y-2 pl-5 text-[17px] leading-[1.7] text-gray-warm">
            <li>Dizajn prilagođen vašoj firmi, koji dobro radi na mobilnom telefonu</li>
            <li>Osnove za Google: naslovi, opisi i strukturirani podaci</li>
            <li>Kontakt forma i povezivanje sa Instagramom i Google mapama</li>
            <li>Besplatan SSL sertifikat (https)</li>
            <li>Domen i nalozi glase na vas, a ne na nas</li>
          </ul>

          <h2 className={H2}>Troškovi posle objave</h2>
          <p className={P}>
            Dizajn i izrada se plaćaju jednom. Svake godine plaćaju se samo domen i hosting. Održavanje (ažuriranja, rezervne
            kopije, manje izmene) je opciono i košta {SR_CARE_MONTHLY.min}–{eur(SR_CARE_MONTHLY.max)} mesečno.
          </p>

          <h2 className={H2}>Za apartmane, hostele i hotele</h2>
          <p className={P}>
            Booking.com i slične platforme uzimaju proviziju na svaku rezervaciju. Sajt sa direktnim rezervacijama omogućava
            da gost koji vas jednom pronađe sledeći put rezerviše direktno kod vas.{" "}
            <a className={LINK} href="/en/hotel-website-design">Više o sajtovima za hotele</a> (na engleskom).
          </p>

          <h2 className={H2}>Kako radimo</h2>
          <p className={P}>
            Naš tim živi u Srbiji. Radimo sa firmama iz Beograda, Novog Sada, Niša i cele Srbije, i ceo posao ide online. Online
            sastanke držimo na engleskom, a na poruke i mejlove odgovaramo i na srpskom. Tokom rada sajt pratite preko linka za
            pregled sa svog telefona. Pored sajtova, objavljujemo i sopstvene
            aplikacije, među njima <a className={LINK} href="https://apps.apple.com/app/balkantr-balkan-languages/id6834079467" target="_blank" rel="noopener noreferrer">BalkanTR</a> za
            učenje srpskog, i turistički vodič <a className={LINK} href="https://balkangez.com" target="_blank" rel="noopener noreferrer">BalkanGez</a>.
          </p>

          <h2 className={H2}>Česta pitanja</h2>
          <dl className="mt-6 divide-y divide-line border-y border-line">
            {FAQ.map((f) => (
              <div key={f.q} className="py-5">
                <dt className="text-[17px] text-bone">{f.q}</dt>
                <dd className="mt-2 text-[16px] leading-[1.7] text-gray-warm">{f.a}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-16 rounded-3xl border border-line bg-surface/60 p-6 sm:p-8">
            <p className="text-xl font-light text-bone">Želite ponudu za svoj sajt?</p>
            <p className="mt-3 text-[16px] leading-[1.7] text-gray-warm">
              Pišite nam na <a className={LINK} href="mailto:info@woodstonestudio.com">info@woodstonestudio.com</a> ili na{" "}
              <a className={LINK} href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Instagramu</a>. Svoj postojeći sajt
              možete i besplatno da proverite pomoću naše <a className={LINK} href="/en/site-audit">analize sajta</a> (na engleskom).
            </p>
          </div>
        </article>
      </main>
      <Footer t={enSections.footer} />
    </>
  );
}
