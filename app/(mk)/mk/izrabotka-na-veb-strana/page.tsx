import type { Metadata } from "next";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { enNav, enSections } from "@/lib/i18n";
import { SR_BASE, SR_CARE_MONTHLY, WEEKS, LANG_EXTRA } from "@/lib/pricing";
import { INSTAGRAM_URL } from "@/components/instagram-button";

/**
 * Makedonca (Kiril) fiyat sayfası: "Колку чини изработка на веб страна во Македонија?"
 * Sırpça /sr/izrada-sajta sayfasının kalıbı. Fiyatlar Sırbistan sayfasıyla aynı (lib/pricing.ts SR_BASE);
 * Aralık 2026'da Kuzey Makedonya için güvenilir yerel fiyat verisi bulunamadı.
 */

const SITE = "https://woodstonestudio.com";
const PATH = "/mk/izrabotka-na-veb-strana";
const PUBLISHED = "2026-12-19";
const PRICES_AS_OF = "2026-12-19";

type K = keyof typeof SR_BASE;
const eur = (n: number) => `${n.toLocaleString("de-DE")} €`;
const range = (k: K) => `${SR_BASE[k].min.toLocaleString("de-DE")}–${eur(SR_BASE[k].max)}`;
const weeks = (k: K) => `${WEEKS[k].min}–${WEEKS[k].max} недели`;

const ROWS: { k: K; name: string; note: string; from?: boolean }[] = [
  { k: "landing", name: "Презентациска веб страна", note: "1–5 страници, за фирма, производ или услуга" },
  { k: "corporate", name: "Деловна веб страна", note: "услуги, за нас, галерија, контакт, блог" },
  { k: "ecommerce", name: "Онлајн продавница", note: "производи, кошничка, онлајн плаќање" },
  { k: "booking", name: "Онлајн закажување", note: "за фризерски и козметички салони, теретани, ресторани" },
  { k: "mobile", name: "Мобилна апликација (iOS и Android)", note: "објавена на App Store и Google Play", from: true },
];

const ANSWER = `Од декември 2026, кај WoodstoneStudio презентациска веб страна чини ${range("landing")}, деловна веб страна ${range("corporate")}, онлајн продавница ${range("ecommerce")}, а систем за онлајн закажување ${range("booking")}. Мобилните апликации почнуваат од ${eur(SR_BASE.mobile.min)}. Плаќањето е 50% на почеток и 50% кога страната ќе биде објавена; конечната цена ја даваме во писмена понуда, откако ќе ни го опишете проектот.`;

const FAQ: { q: string; a: string }[] = [
  {
    q: "Колку чини едноставна веб страна во Македонија?",
    a: `Кај WoodstoneStudio презентациска веб страна со 1–5 страници чини ${range("landing")} и се објавува за ${weeks("landing")}.`,
  },
  {
    q: "Колку чини онлајн продавница?",
    a: `${range("ecommerce")}, зависно од бројот на производи и начините на плаќање. Рокот е ${weeks("ecommerce")}.`,
  },
  {
    q: "Дали има месечни или годишни трошоци?",
    a: `Дизајнот и изработката се плаќаат еднаш. Секоја година се плаќаат само доменот и хостингот. Одржувањето е опционално: ${SR_CARE_MONTHLY.min}–${eur(SR_CARE_MONTHLY.max)} месечно.`,
  },
  {
    q: "Колку чини дополнителен јазик?",
    a: `Секој дополнителен јазик (на пример англиски за странски гости) додава околу ${Math.round(LANG_EXTRA * 100)}% на основната цена.`,
  },
  {
    q: "Дали работите со фирми од цела Македонија?",
    a: "Да. Работиме со фирми од Скопје, Битола, Охрид, Тетово и од цела Македонија, како и од странство. Целата работа се одвива онлајн, преку е-пошта и Instagram.",
  },
  {
    q: "На кој јазик можам да ви пишам?",
    a: "Пишете ни на македонски или англиски. Вашата веб страна може да биде на македонски и на други јазици.",
  },
  {
    q: "Како да ве контактирам?",
    a: "Пишете ни на info@woodstonestudio.com или на Instagram (@woodstonestudio35).",
  },
];

export const metadata: Metadata = {
  title: "Колку чини изработка на веб страна во Македонија? Цени 2026",
  description: `Цени за изработка на веб страна кај WoodstoneStudio: презентациска страна од ${eur(SR_BASE.landing.min)}, деловна страна од ${eur(SR_BASE.corporate.min)}, онлајн продавница од ${eur(SR_BASE.ecommerce.min)}. Рокови, годишни трошоци и што е вклучено.`,
  alternates: { canonical: PATH },
  openGraph: {
    title: "Колку чини изработка на веб страна во Македонија? Цени 2026",
    url: SITE + PATH,
    siteName: "WoodstoneStudio",
    locale: "mk_MK",
    type: "article",
    images: [{ url: "/og-cover.jpg", width: 1200, height: 630, alt: "WoodstoneStudio — изработка на веб страни" }],
  },
};

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE}${PATH}#webpage`,
      url: SITE + PATH,
      name: "Колку чини изработка на веб страна во Македонија? Цени 2026",
      inLanguage: "mk",
      datePublished: PUBLISHED,
      dateModified: PUBLISHED,
      abstract: ANSWER,
      author: { "@id": `${SITE}/#organization` },
      publisher: { "@id": `${SITE}/#organization` },
    },
    {
      "@type": "Service",
      serviceType: "Изработка и дизајн на веб страни",
      provider: { "@id": `${SITE}/#organization` },
      areaServed: { "@type": "Country", name: "North Macedonia" },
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
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-bone-dim">Изработка на веб страни · Македонија</p>
          <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-gray-warm">
            Автор:{" "}
            <a href="/en/about" rel="author" className="text-bone-dim underline-offset-4 hover:underline">WoodstoneStudio</a>
            {" · "}Објавено: <time dateTime={PUBLISHED}>19 декември 2026</time>
            {" · "}Цени: <time dateTime={PRICES_AS_OF}>декември 2026</time>
          </p>

          <h1 className="mt-6 text-[34px] font-light leading-[1.12] tracking-tightest text-bone sm:text-[44px]">
            Колку чини изработка на веб страна во Македонија?
          </h1>
          <p className="mt-8 text-[19px] leading-[1.7] text-bone">{ANSWER}</p>

          <h2 className={H2}>Цени според видот на проектот</h2>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full border-collapse text-left text-[15px]">
              <thead>
                <tr className="border-b border-line font-mono text-[11px] uppercase tracking-[0.16em] text-bone-dim">
                  <th className="py-3 pr-4 font-normal">Проект</th>
                  <th className="py-3 pr-4 font-normal">Цена</th>
                  <th className="py-3 font-normal">Рок</th>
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
                      {r.from ? `од ${eur(SR_BASE[r.k].min)}` : range(r.k)}
                    </td>
                    <td className="whitespace-nowrap py-4 text-gray-warm">{weeks(r.k)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-[14px] leading-[1.6] text-gray-warm">
            Ориентациони цени за веб страна на еден јазик. Секој дополнителен јазик додава околу {Math.round(LANG_EXTRA * 100)}%.
          </p>

          <h2 className={H2}>Што е вклучено</h2>
          <ul className="mt-5 list-disc space-y-2 pl-5 text-[17px] leading-[1.7] text-gray-warm">
            <li>Дизајн прилагоден на вашата фирма, кој добро работи на мобилен телефон</li>
            <li>Основи за Google: наслови, описи и структурирани податоци</li>
            <li>Контакт форма и поврзување со Instagram и Google Maps</li>
            <li>Бесплатен SSL сертификат (https)</li>
            <li>Доменот и сметките се на ваше име, а не на наше</li>
          </ul>

          <h2 className={H2}>Трошоци по објавувањето</h2>
          <p className={P}>
            Дизајнот и изработката се плаќаат еднаш. Секоја година се плаќаат само доменот и хостингот. Одржувањето (ажурирања,
            резервни копии, помали измени) е опционално и чини {SR_CARE_MONTHLY.min}–{eur(SR_CARE_MONTHLY.max)} месечно.
          </p>

          <h2 className={H2}>За апартмани, хостели и хотели</h2>
          <p className={P}>
            Booking.com и слични платформи земаат провизија за секоја резервација. Веб страна со директни резервации овозможува
            гостинот што еднаш ве нашол, следниот пат да резервира директно кај вас, на пример во Охрид или Струга.{" "}
            <a className={LINK} href="/en/hotel-website-design">Повеќе за веб страни за хотели</a> (на англиски).
          </p>

          <h2 className={H2}>Како работиме</h2>
          <p className={P}>
            Работиме со фирми од цела Македонија, и целата работа се одвива онлајн: пишете ни на е-пошта или на Instagram, а
            ние ви испраќаме писмена понуда. Додека трае изработката, страната ја следите преку линк за преглед од вашиот
            телефон. Освен веб страни, објавуваме и сопствени апликации, меѓу кои{" "}
            <a className={LINK} href="https://apps.apple.com/app/balkantr-balkan-languages/id6834079467" target="_blank" rel="noopener noreferrer">BalkanTR</a>{" "}
            за учење балкански јазици.
          </p>

          <h2 className={H2}>Чести прашања</h2>
          <dl className="mt-6 divide-y divide-line border-y border-line">
            {FAQ.map((f) => (
              <div key={f.q} className="py-5">
                <dt className="text-[17px] text-bone">{f.q}</dt>
                <dd className="mt-2 text-[16px] leading-[1.7] text-gray-warm">{f.a}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-12 text-[14px] leading-[1.7] text-gray-warm">
            <span className="text-bone-dim">Na latinica:</span> Kolku čini izrabotka na veb strana vo Makedonija? Kaj WoodstoneStudio
            prezentaciska veb strana čini {range("landing")}, delovna veb strana {range("corporate")}, onlajn prodavnica{" "}
            {range("ecommerce")}, a onlajn zakažuvanje {range("booking")}. Mobilni aplikacii od {eur(SR_BASE.mobile.min)}. Pišete ni
            na info@woodstonestudio.com ili na Instagram.
          </p>

          <div className="mt-16 rounded-3xl border border-line bg-surface/60 p-6 sm:p-8">
            <p className="text-xl font-light text-bone">Сакате понуда за вашата веб страна?</p>
            <p className="mt-3 text-[16px] leading-[1.7] text-gray-warm">
              Пишете ни на <a className={LINK} href="mailto:info@woodstonestudio.com">info@woodstonestudio.com</a> или на{" "}
              <a className={LINK} href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Instagram</a>. Вашата постоечка
              страна можете бесплатно да ја проверите со нашата <a className={LINK} href="/en/site-audit">анализа на веб страна</a> (на англиски).
            </p>
          </div>
        </article>
      </main>
      <Footer t={enSections.footer} />
    </>
  );
}
