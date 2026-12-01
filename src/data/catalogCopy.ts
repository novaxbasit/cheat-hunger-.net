import type { SiteLocale } from '../i18n/locales';
import { deepApplySiteTokens } from '../i18n/brandTokens';
import es from './catalogCopy/locales/es.json';
import de from './catalogCopy/locales/de.json';
import fr from './catalogCopy/locales/fr.json';

/** UI copy for the /products/ catalog page and the header products menu. */
export interface CatalogCopy {
  eyebrow: string;
  title: string;
  subtitle: string;
  trust: string[];
  featuredEyebrow: string;
  from: string;
  priceLabel: string;
  lifetime: string;
  perMonth: string;
  utilitiesEyebrow: string;
  utilitiesTitle: string;
  utilitiesDesc: string;
  chooserEyebrow: string;
  chooserTitle: string;
  chooserDesc: string;
  scenarios: { slug: string; need: string; answer: string }[];
  compareEyebrow: string;
  compareTitle: string;
  compareDesc: string;
  compareRows: { label: string; values: Record<string, string> }[];
  ctaTitle: string;
  ctaDesc: string;
  ctaSupport: string;
  menuHeading: string;
  menuViewAll: string;
  menuTaglines: Record<string, string>;
}

const en: CatalogCopy = {
  "eyebrow": "Store",
  "title": "Products",
  "subtitle": "Explore Hunger Cheats and three separately licensed utilities. Cloud DMA is the documented dependency; HUNGER support for the other utilities must be confirmed.",
  "trust": [
    "Requirements explained",
    "Separate utility licenses",
    "Options at external checkout"
  ],
  "featuredEyebrow": "Main product",
  "from": "From",
  "priceLabel": "Price",
  "lifetime": "Lifetime",
  "perMonth": "/ month",
  "utilitiesEyebrow": "Utilities",
  "utilitiesTitle": "More tools we sell",
  "utilitiesDesc": "Each utility is a separate license, with its own page and its own checkout.",
  "chooserEyebrow": "Not sure?",
  "chooserTitle": "Which product do I need?",
  "chooserDesc": "Start from the situation. Each line opens the product that matches it.",
  "scenarios": [
    {
      "slug": "elite",
      "need": "I want player ESP, resource finding, aimbot and enemy radar for HUNGER.",
      "answer": "Hunger Cheats"
    },
    {
      "slug": "hwid-spoofer",
      "need": "I need to evaluate a device-identifier utility for a confirmed issue.",
      "answer": "HWID Spoofer"
    },
    {
      "slug": "cloud-dma",
      "need": "I need the separate Cloud DMA environment for a supported HUNGER build.",
      "answer": "Cloud DMA"
    },
    {
      "slug": "skin-changer",
      "need": "I want local cosmetic previews in a supported title.",
      "answer": "Skin Changer"
    }
  ],
  "compareEyebrow": "Compare",
  "compareTitle": "Compare products side by side",
  "compareDesc": "Compare features, delivery, and requirements. Product pages explain the details.",
  "compareRows": [
    {
      "label": "Best for",
      "values": {
        "elite": "Player ESP, resource finding, aimbot and radar",
        "hwid-spoofer": "A PC blocked at the hardware layer",
        "cloud-dma": "Single-PC Hyper-V setup",
        "skin-changer": "Cosmetic previews on this client"
      }
    },
    {
      "label": "Delivery",
      "values": {
        "elite": "Confirm current delivery with support",
        "hwid-spoofer": "Confirm current delivery with support",
        "cloud-dma": "Guided Hyper-V installation",
        "skin-changer": "Confirm current delivery with support"
      }
    },
    {
      "label": "Windows",
      "values": {
        "elite": "Windows 10 / 11",
        "hwid-spoofer": "10 / 11, 64-bit, admin",
        "cloud-dma": "10 / 11, 64-bit",
        "skin-changer": "10 / 11, 64-bit"
      }
    },
    {
      "label": "Security settings",
      "values": {
        "elite": "HVCI, Core Isolation, TPM, Secure Boot enabled",
        "hwid-spoofer": "HVCI, TPM, Secure Boot on",
        "cloud-dma": "Hyper-V and CPU virtualization required",
        "skin-changer": "HVCI, TPM, Secure Boot on"
      }
    }
  ],
  "ctaTitle": "Still deciding?",
  "ctaDesc": "Ask about the intended title, requirements or an unresolved feature before choosing a product.",
  "ctaSupport": "Ask support",
  "menuHeading": "Products",
  "menuViewAll": "Compare all products",
  "menuTaglines": {
    "elite": "Player ESP, resource finding, aimbot and radar",
    "hwid-spoofer": "Disk, MAC, and GPU identifier pass",
    "cloud-dma": "Single-PC infrastructure and encrypted activation",
    "skin-changer": "Skins, outfits, and knives on screen"
  }
};

const byLocale: Record<SiteLocale, CatalogCopy> = {
  en,
  es: es as CatalogCopy,
  de: de as CatalogCopy,
  fr: fr as CatalogCopy,
};

const finalized = Object.fromEntries(
  Object.entries(byLocale).map(([locale, copy]) => [locale, deepApplySiteTokens(copy)]),
) as Record<SiteLocale, CatalogCopy>;

export function getCatalogCopy(locale: SiteLocale): CatalogCopy {
  return finalized[locale];
}
