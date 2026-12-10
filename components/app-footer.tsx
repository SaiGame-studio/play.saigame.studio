"use client";

import { GAME_SITE_URL, STUDIO_URL } from "@/lib/config";
import { GAME_SITE_NAME, SITE_NAME, STUDIO_SITE_NAME } from "@/lib/site-config";
import { useTranslation } from "@/lib/i18n/use-translation";

/** Site footer: brand, copyright, product links and legal policies. */
export function AppFooter() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer id="app-footer" className="app-footer border-t border-border bg-card/40">
      <div id="app-footer-inner" className="app-footer-inner mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-6 text-sm text-muted-foreground">
        <div id="app-footer-brand" className="app-footer-brand flex items-center gap-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img id="app-footer-logo" src="/logo.png" alt="" width={24} height={24} className="app-footer-logo size-6 [image-rendering:pixelated]" />
          <span id="app-footer-name" className="app-footer-name font-display text-lg font-bold uppercase leading-none text-foreground">
            {SITE_NAME}
          </span>
          <span id="app-footer-copyright" className="app-footer-copyright">
            {t("footer.copyright", { year })}
          </span>
        </div>
        <nav id="app-footer-links" className="app-footer-links flex flex-wrap items-center gap-x-4 gap-y-2">
          <a id="app-footer-game-link" href={GAME_SITE_URL} className="app-footer-game-link hover:text-foreground hover:underline">
            {GAME_SITE_NAME}
          </a>
          <a id="app-footer-studio-link" href={STUDIO_URL} className="app-footer-studio-link hover:text-foreground hover:underline">
            {STUDIO_SITE_NAME}
          </a>
          <a id="app-footer-privacy-link" href={t("legal.privacyPolicyUrl")} className="app-footer-privacy-link text-foreground underline underline-offset-4 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
            {t("legal.privacyPolicy")}
          </a>
          <a id="app-footer-transaction-policies-link" href={t("legal.transactionPoliciesUrl")} className="app-footer-transaction-policies-link text-foreground underline underline-offset-4 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
            {t("legal.transactionPolicies")}
          </a>
        </nav>
      </div>
    </footer>
  );
}
