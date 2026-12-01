import type { IconName } from '../components/icons/types';
import type { SiteLocale } from '../i18n/locales';
import { getSiteFaqs as getSiteFaqsForLocale } from './faq/locale';
import { isUtilityEnabled } from '../config/catalog';
import { applySiteTokens } from '../i18n/brandTokens';

export type FaqTopic =
  | 'all'
  | 'plans'
  | 'esp'
  | 'aim'
  | 'safety'
  | 'products'
  | 'blog'
  | 'setup';

export interface SiteFaqItem {
  id: string;
  topic: FaqTopic;
  icon: IconName;
  q: string;
  a: string;
  aHtml?: string;
  scopes?: string[];
  /** Utility slugs the answer talks about; the item is hidden when any of them is not sold. */
  requires?: string[];
}

export const siteFaqs: SiteFaqItem[] = [
  {
    "id": "status",
    "topic": "setup",
    "icon": "faqStatus",
    "q": "How do I confirm current HUNGER compatibility?",
    "a": "Ask support for the exact supported game build before purchasing or using the software. The supplied description gives no live status or patch-support timetable."
  },
  {
    "id": "after-buy",
    "topic": "setup",
    "icon": "faqAfterBuy",
    "q": "What should I confirm before checkout?",
    "a": "Confirm delivery, access terms and current installation instructions. The product brief does not document a loader, menu hotkey or installation sequence. Purchase options are provided by external checkout."
  },
  {
    "id": "ban-risk",
    "topic": "safety",
    "icon": "faqBanRisk",
    "q": "Can using Hunger Cheats lead to a ban?",
    "a": "Yes. Third-party cheat software may violate the game’s terms and lead to account penalties. No undetectability or protection from bans is guaranteed. Stream-proof does not remove this risk."
  },
  {
    "id": "platforms",
    "topic": "setup",
    "icon": "faqPlatforms",
    "q": "Which Windows versions and settings are required?",
    "a": "Windows 10 and 11 are supported. HVCI, Core Isolation, TPM and Secure Boot must be enabled. Cloud DMA is also required separately for full functionality on supported builds."
  },
  {
    "id": "license-move",
    "topic": "setup",
    "icon": "faqLicenseMove",
    "q": "Is Cloud DMA included with Hunger Cheats?",
    "a": "The description identifies Cloud DMA as a separate requirement for full functionality on supported builds. It does not say it is included. Read the Cloud DMA page and confirm all separate purchases before paying."
  },
  {
    "id": "products-page",
    "topic": "products",
    "icon": "faqProductsPage",
    "q": "Where can I compare the products?",
    "a": "Open the <a href=\"/products/\">products page</a> for Hunger Cheats and the separate utilities. HWID Spoofer and Skin Changer are not documented HUNGER dependencies or confirmed HUNGER-compatible products."
  },
  {
    "id": "what-is-esp",
    "topic": "esp",
    "icon": "faqProductsPage",
    "q": "What does resource ESP show?",
    "a": "It is advertised to mark resources and crucial items. Exact item categories, filters, range and collection behavior are not documented. See the <a href=\"/cheats/\">feature details</a> before assuming a specific display."
  },
  {
    "id": "esp-vs-aim",
    "topic": "aim",
    "icon": "faqProductsPage",
    "q": "Does the Melee module mean melee aimbot?",
    "a": "Not necessarily. Aimbot and Melee are separate advertised labels. Extended reach, automated attacks, timing assistance and melee targeting behavior are not documented."
  },
  {
    "id": "stream-proof",
    "topic": "safety",
    "icon": "faqBanRisk",
    "q": "Is the stream-proof overlay guaranteed to stay hidden?",
    "a": "No capture method or reliability guarantee is documented. Confirm your recording or streaming application and capture mode with support. Overlay visibility is separate from game-rule enforcement."
  },
  {
    "id": "cloud-dma-what",
    "topic": "products",
    "icon": "accountRecovery",
    "scopes": [
      "cloud-dma"
    ],
    "requires": [
      "cloud-dma"
    ],
    "q": "What does Cloud DMA provide?",
    "a": "It provides a single-PC Hyper-V environment with guided installation and encrypted activation. Review the <a href=\"/cloud-dma/\">Cloud DMA requirements</a> and confirm the HUNGER integration instructions."
  },
  {
    "id": "cloud-dma-requires",
    "topic": "setup",
    "icon": "faqPlatforms",
    "scopes": [
      "cloud-dma"
    ],
    "requires": [
      "cloud-dma"
    ],
    "q": "Which extra purchases does Cloud DMA require?",
    "a": "GREENWARD, Static Server and AWS are required and purchased separately. Hyper-V, enabled CPU virtualization, at least 8 GB RAM and stable broadband are also listed; 16 GB RAM is recommended."
  },
  {
    "id": "hwid-when",
    "topic": "products",
    "icon": "faqProductsPage",
    "scopes": [
      "hwid-spoofer"
    ],
    "requires": [
      "hwid-spoofer"
    ],
    "q": "Does HWID Spoofer remove an account sanction?",
    "a": "No. The separate utility changes listed device identifiers and includes a cleaner. It does not edit an account sanction. Confirm the cause of a login error and current title coverage before purchase."
  },
  {
    "id": "skin-visible",
    "topic": "products",
    "icon": "faqProductsPage",
    "scopes": [
      "skin-changer"
    ],
    "requires": [
      "skin-changer"
    ],
    "q": "Does Skin Changer add real inventory items?",
    "a": "No. It draws cosmetic previews on your display in supported games. Items cannot be traded and other players are not expected to see them. HUNGER support is not documented."
  },
  {
    "id": "blog-vs-cheats",
    "topic": "blog",
    "icon": "faqProductsPage",
    "q": "Where are full product specifications?",
    "a": "Use the <a href=\"/cheats/\">HUNGER product page</a> for feature evaluation and purchase requirements. Guides explain individual questions and do not establish undocumented product capabilities."
  }
];

export const SITE_FAQ_SECTION_COPY = {
  eyebrow: 'All topics',
  title: 'Faq: Browse by category',
  subtitle: 'Plans, ESP, aim, products, setup, and the longer answers.',
} as const;

export const SITE_FAQ_FILTER_TOPICS: FaqTopic[] = [
  'all',
  'plans',
  'esp',
  'aim',
  'safety',
  'products',
  'blog',
  'setup',
];

/** Section copy when FAQ list is scoped to the current page (not /faq/). */
export const CONTEXTUAL_FAQ_SECTION_COPY = {
  eyebrow: 'FAQ',
  title: 'Questions about this page',
  subtitle: 'Answers for this page. The FAQ page holds the rest.',
} as const;

export function faqFilterTopicsForItems(items: SiteFaqItem[]): FaqTopic[] {
  const present = new Set(items.map((item) => item.topic));
  const topics: FaqTopic[] = ['all'];
  for (const topic of SITE_FAQ_FILTER_TOPICS) {
    if (topic !== 'all' && present.has(topic)) topics.push(topic);
  }
  return topics;
}

export { getProductFaqs, getSiteFaqs, getLandingFaqs, getAllFaqs } from './faq/locale';

const BLOG_FAQ_IDS: Record<string, string[]> = {};
const DEFAULT_BLOG_FAQ_IDS = ['blog-vs-cheats', 'status', 'after-buy', 'platforms'];

function pickFaqItems(ids: string[], locale: SiteLocale): SiteFaqItem[] {
  const localized = getSiteFaqsForLocale(locale);
  const seen = new Set<string>();
  return ids
    .map((id) => localized.find((item) => item.id === id))
    .filter((item): item is SiteFaqItem => Boolean(item))
    .filter((item) => (item.requires ?? []).every(isUtilityEnabled))
    .filter((item) => {
      if (seen.has(item.id)) return false;
      seen.add(item.id);
      return true;
    })
    .slice(0, 5)
    .map((item) => ({ ...item, q: applySiteTokens(item.q), a: applySiteTokens(item.a) }));
}

export function getBlogFaqs(_tag: string, slug: string, locale: SiteLocale = 'en'): SiteFaqItem[] {
  return pickFaqItems(BLOG_FAQ_IDS[slug] ?? DEFAULT_BLOG_FAQ_IDS, locale);
}

export function getForumFaqs(slug: string, locale: SiteLocale = 'en'): SiteFaqItem[] {
  const ids = ['status', 'after-buy', 'ban-risk', 'platforms'];
  if (slug.includes('hwid')) ids.unshift('hwid-when');
  if (slug.includes('skin')) ids.unshift('skin-visible');
  if (slug.includes('esp') || slug.includes('minimap')) ids.unshift('what-is-esp');
  if (slug.includes('aim')) ids.unshift('esp-vs-aim');
  if (slug.includes('license') || slug.includes('lifetime')) ids.unshift('elite-slots');
  if (slug.includes('ban-risk') || slug.includes('cheat-ban')) ids.unshift('build-status');
  return pickFaqItems(ids, locale);
}

