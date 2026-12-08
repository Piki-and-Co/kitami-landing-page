/**
 * tarteaucitron.js — Configuration centralisée
 *
 * Ce fichier est importé par toutes les pages du site.
 * Il initialise tarteaucitron (gestion des cookies) et déclare les services (futurs Google/Meta).
 *
 * Pré-requis : charger tarteaucitron.js AVANT ce fichier.
 * <script src="/vendor/tarteaucitron/tarteaucitron.min.js"></script>
 * (auto-hébergé, voir integrations/tarteaucitron.mjs)
 * <script src="/js/tarteaucitron-init.js"></script>
 */

tarteaucitron.init({
  "privacyUrl":        "/legal/cookies",    /* Lien vers la politique cookies */
  "bodyPosition":      "bottom",
  "hashtag":           "#cookies",
  "cookieName":        "tarteaucitron",
  "orientation":       "bottom",
  "groupServices":     false,
  "obligatoryTimer":   0,

  "showAlertSmall":    false,                   /* Pas de petit bandeau résiduel */
  "cookieslist":       false,
  "showIcon":          false,                   /* Pas d'icône flottante (on utilise un lien footer) */

  "adblocker":         false,
  "DenyAllCta":        true,                    /* CNIL : bouton "Tout refuser" obligatoire */
  "AcceptAllCta":      true,
  "highPrivacy":       true,                    /* CNIL : pas d'acceptation implicite */

  "removeCredit":      false,
  "moreInfoLink":      true,
  "handleBrowserDNTRequest": false,
  "useExternalCss":    false,                   /* Utiliser le CSS intégré à tarteaucitron */
  "useExternalJs":     false,

  "readmoreLink":      "legal/cookies",    /* Lien "en savoir plus" */

  "mandatory":         true,                    /* Afficher la catégorie "cookies nécessaires" */
  "mandatoryCta":      true,

  /* Conservation du consentement : 6 mois (182 jours). "cookieExpire" n'est pas lu par
     tarteaucitron 1.37 : la durée est fixée par tarteaucitronForceExpire (src/components/SiteHead.astro). */
  "cookieExpire":      182
});

// Services futurs possibles à ajouter ci-dessous comme Google Analytics / Facebook Pixel / etc.
// Google Consent Mode v2: each choice in the banner sends gtag('consent', 'update', …)
(tarteaucitron.job = tarteaucitron.job || []).push(
    'gcmanalyticsstorage', // analytics_storage (Analytics)
    'gcmadstorage',        // ad_storage (Ads)
    'gcmadsuserdata',      // ad_user_data and ad_personalization
    'gcmpersonalization'   // personalization_storage (not an ads signal)
);