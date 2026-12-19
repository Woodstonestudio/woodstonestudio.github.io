import Image from "next/image";

/**
 * Footer — tam marka imzasının göründüğü tek yer.
 */
import { trSections, type SectionsDict } from "@/lib/i18n";
import { CookieSettingsButton } from "@/components/cookie-consent";

export function Footer({ t = trSections.footer }: { t?: SectionsDict["footer"] }) {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
        <div className="flex flex-col gap-10 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-center gap-4">
            <Image
              src="/brand/logo-badge-v2.webp"
              alt="WoodstoneStudio"
              width={64}
              height={64}
              className="h-16 w-16 shrink-0 object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.3)]"
            />
            <div>
              <div className="text-[15px] font-medium tracking-tight text-bone">
                WoodstoneStudio
              </div>
              <div className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.2em] text-gray-warm">
                {t.tagline}
              </div>
            </div>
          </div>

          <nav aria-label={t.ariaLabel} className="flex flex-wrap gap-x-8 gap-y-3 sm:justify-end">
            {t.links.map((l) => (
              <a key={l.href} href={l.href} className="text-sm text-gray-warm transition-colors hover:text-bone">
                {l.label}
              </a>
            ))}
          </nav>
        </div>

        {/* İletişim: tıklanabilir e-posta ve Instagram (telefon numarası yok) (tarayıcı ve botlar için açık iletişim sinyali) */}
        <address className="mt-10 flex flex-wrap gap-x-8 gap-y-3 not-italic">
          <a href="mailto:info@woodstonestudio.com" className="text-sm text-gray-warm transition-colors hover:text-bone">
            info@woodstonestudio.com
          </a>
          <a href="https://www.instagram.com/woodstonestudio35" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-warm transition-colors hover:text-bone">
            Instagram
          </a>
          <a href="/sq/dizajn-web" hrefLang="sq" lang="sq" className="text-sm text-gray-warm transition-colors hover:text-bone">
            Shqipëri · Çmimet
          </a>
          <a href="/sr/izrada-sajta" hrefLang="sr" lang="sr" className="text-sm text-gray-warm transition-colors hover:text-bone">
            Srbija · Cene
          </a>
          <a href="/mk/izrabotka-na-veb-strana" hrefLang="mk" lang="mk" className="text-sm text-gray-warm transition-colors hover:text-bone">
            Македонија · Цени
          </a>
        </address>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gray-warm">
            © {year} WOODSTONESTUDIO LLC
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href={t.privacyHref}
              className="font-mono text-[10px] uppercase tracking-[0.18em] text-gray-warm transition-colors hover:text-bone"
            >
              {t.privacyLabel}
            </a>
            {t.privacyHref === "/gizlilik" && (
              <a
                href="/en/about"
                hrefLang="en"
                className="font-mono text-[10px] uppercase tracking-[0.18em] text-gray-warm transition-colors hover:text-bone"
              >
                About us (English)
              </a>
            )}
            <CookieSettingsButton label={t.cookieLabel} />
          </div>
        </div>
      </div>
    </footer>
  );
}
