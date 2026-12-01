import {
  ALL_UTILITY_PRODUCT_SLUGS,
  CHEAT_PRODUCT_SLUGS,
  CHEATS_PRIMARY_SLUG,
  HWID_SPOOFER_SLUG,
  SKIN_CHANGER_SLUG,
  CLOUD_DMA_SLUG,
  UTILITY_PRODUCT_PATHS,
  UTILITY_PRODUCT_SLUGS,
  type UtilityProductSlug,
} from '../config/catalog';
import { PRODUCT_BASE } from '../config/site';
import { CHEAT_PRODUCT_NAME } from '../config/game';
import { getTranslations } from '../i18n';
import { deepApplySiteTokens } from '../i18n/brandTokens';
import type { SiteLocale } from '../i18n/locales';
import type { Translations } from '../i18n/types';
import { checkoutForSlug } from '../config/checkout';
import { SHOWCASE_GALLERY_KEYS } from '../config/gameplayMedia';
import { HWID_GALLERY_KEYS } from '../config/hwidMedia';
import type { IconName } from '../components/icons/types';
import { getProductCopyBundle, registerProductCopyBundle, type ProductCopyBundle } from './products/exportCopy';
import esProductCopy from './products/locales/es.json';
import deProductCopy from './products/locales/de.json';
import frProductCopy from './products/locales/fr.json';

export interface ProductSlide {
  /** Still image, or the poster frame when `videoSrc` is set. */
  src: string;
  alt: string;
  caption: string;
  captionDesc: string;
  width?: number;
  height?: number;
  /** `image` unless a clip is attached. */
  kind?: 'image' | 'video';
  /** MP4 or WebM. The slider shows this instead of the still; `src` stays the poster. */
  videoSrc?: string;
}

export interface ProductOverview {
  title: string;
  paragraphs: string[];
}

export interface AcquisitionStep {
  num: string;
  title: string;
  desc: string;
}

export interface ProductAcquisition {
  title: string;
  steps: AcquisitionStep[];
}

export interface SystemRequirement {
  icon: IconName;
  text: string;
}

export interface ProductPage {
  slug: string;
  kind: 'tier' | 'utility';
  badge: string;
  category?: string;
  tier?: string;
  name: string;
  title: string;
  subtitle: string;
  desc: string;
  features: string[];
  more: number;
  variant?: 'essential' | 'popular';
  buyUrl: string;
  images: ProductSlide[];
  overview: ProductOverview;
  acquisition: ProductAcquisition;
  goodToKnow: string;
  limitations: string;
  fullFeatures: string[];
  systemRequirements: SystemRequirement[];
  about?: { type: 'h2' | 'p'; text: string }[];
  body: { type: 'h2' | 'p'; text: string }[];
  relatedBlogSlugs: string[];
  relatedForumSlugs: string[];
}

/** Guides paired with each product detail page */
export const productRelatedBlogSlugs: Record<string, string[]> = {
  "elite": [
    "hunger-resource-esp",
    "hunger-radar-and-player-esp",
    "hunger-combat-features",
    "hunger-windows-requirements",
    "hunger-cloud-dma-dependency",
    "hunger-update-compatibility-check"
  ],
  "hwid-spoofer": [
    "hwid-spoofer-account-and-device"
  ],
  "skin-changer": [
    "skin-changer-local-cosmetics"
  ],
  "cloud-dma": [
    "hunger-cloud-dma-dependency",
    "hunger-windows-requirements"
  ]
};

/** Community threads paired with each product detail page */
export const productRelatedForumSlugs: Record<string, string[]> = {};

const productBase = PRODUCT_BASE;

const hwidAcquisitionSteps: AcquisitionStep[] = [
  {
    num: '01',
    title: 'Match your title to the list',
    desc: 'Review the listed anti-cheat families and confirm the exact title and current build with support. The HUNGER product summary does not establish coverage for this separate utility.',
  },
  {
    num: '02',
    title: 'Review available access options',
    desc: 'Either license includes the operator panel and the trace cleaner.',
  },
  {
    num: '03',
    title: 'Set Windows before the first spoof',
    desc: 'In Windows Security, turn HVCI and Core Isolation on. In firmware, turn TPM and Secure Boot on. Do both before the first session. Administrator rights on this PC are also required for the spoof and the cleaner.',
  },
  {
    num: '04',
    title: 'Change IDs, clean, then launch',
    desc: 'The portal guide order is the identifier change, then the bundled cleanup, then the game client.',
  },
];

const cloudDmaAcquisitionSteps: AcquisitionStep[] = [
  { num: '01', title: 'Check Windows and firmware', desc: 'Confirm that your Windows edition supports Hyper-V and turn on CPU virtualization in firmware.' },
  { num: '02', title: 'Check the separate purchases', desc: 'You also need GREENWARD, Static Server and AWS. Each is purchased separately.' },
  { num: '03', title: 'Review checkout terms', desc: 'Current options, access terms and pricing are shown at checkout.' },
  { num: '04', title: 'Run the guided setup', desc: 'Install the Hyper-V environment and activate it over a stable internet connection.' },
];

const skinChangerAcquisitionSteps: AcquisitionStep[] = [
  {
    num: '01',
    title: 'Ask if your game is still listed',
    desc: 'Major titles are covered, and a patch can move that list. Send support the game name before checkout and ask if those cosmetics are still listed.',
  },
  {
    num: '02',
    title: 'Review cosmetic access terms',
    desc: 'The library itself does not change with the term. Current options, access terms and pricing are shown at checkout.',
  },
  {
    num: '03',
    title: 'Prepare Windows for the cosmetic client',
    desc: 'Before the first session, Windows Security needs HVCI and Core Isolation. Firmware needs TPM and Secure Boot.',
  },
  {
    num: '04',
    title: 'Choose looks inside the client',
    desc: 'When the portal has delivered access, open the lightweight client. For that session, choose a weapon skin, an outfit, or a knife variant.',
  },
];

const defaultAcquisitionSteps: AcquisitionStep[] = [
  {
    "num": "01",
    "title": "Match features to your needs",
    "desc": "Review the advertised module list and confirm any behavior essential to your purchase."
  },
  {
    "num": "02",
    "title": "Check Windows and Cloud DMA",
    "desc": "Enable the listed security settings and review the separate Cloud DMA infrastructure requirements."
  },
  {
    "num": "03",
    "title": "Confirm build, delivery and terms",
    "desc": "Ask support about current compatibility and setup. Review the external checkout’s access and payment terms."
  },
  {
    "num": "04",
    "title": "Use current setup instructions",
    "desc": "Follow the instructions supplied for your supported build. Installation steps and hotkeys are not established by this page."
  }
];

function acquisitionFor(productName: string): ProductAcquisition {
  return {
    title: `How to get ${productName}`,
    steps: defaultAcquisitionSteps,
  };
}

const sharedGoodToKnow =
  "Cloud DMA is required for full functionality on supported builds and is not described as bundled. Ask support for the supported game version, delivery process and installation instructions before purchase.";

const sharedLimitations =
  "Cheat software can violate the game’s terms and lead to account penalties. No undetectability, ban protection, performance result or patch-support guarantee is established. Steam-only support, specific controls and exact module behavior are not confirmed.";

const mainProductSystemRequirements: SystemRequirement[] = [
  {
    "icon": "reqWindows",
    "text": "Windows 10 or Windows 11 on PC."
  },
  {
    "icon": "reqShieldGuide",
    "text": "HVCI and Core Isolation enabled in Windows Security."
  },
  {
    "icon": "reqSettings",
    "text": "TPM and Secure Boot enabled in firmware."
  },
  {
    "icon": "reqSettings",
    "text": "Separate Cloud DMA required for full functionality on supported builds."
  },
  {
    "icon": "reqWifi",
    "text": "Confirm supported game build, delivery and setup instructions before purchase."
  }
];

const galleryRaw = {
  "gpWorldMenu": {
    "src": "/images/gameplay/hunger-world-menu.webp",
    "alt": "Approved HUNGER World menu image with Loot / Item ESP, Containers, name and distance options, and a 2D Radar panel.",
    "caption": "World: resources and radar",
    "captionDesc": "The supplied image shows loot and container options beside radar controls. Displayed distances are image values, not setup recommendations.",
    "width": 1330,
    "height": 840
  },
  "gpAimbotMenu": {
    "src": "/images/gameplay/hunger-aimbot-menu.webp",
    "alt": "Approved HUNGER Aimbot menu image with aim keys, Smoothness and FOV sliders, Bone selection, Visible Check and Draw FOV.",
    "caption": "Aimbot: targeting controls",
    "captionDesc": "The supplied image shows aiming controls and example selections. It does not establish defaults or performance.",
    "width": 1330,
    "height": 840
  },
  "gpMiscMenu": {
    "src": "/images/gameplay/hunger-misc-menu.webp",
    "alt": "Approved HUNGER Misc menu image with Stream-Proof, menu and panic keys, configuration options, and Cloud DMA and AWS connection labels.",
    "caption": "Misc: controls and connections",
    "captionDesc": "The supplied image shows general controls and Cloud DMA/AWS labels. Connected text belongs to the image and is not live service status.",
    "width": 1330,
    "height": 840
  }
};

type GalleryKey = keyof typeof galleryRaw;

function slide(...keys: GalleryKey[]): ProductSlide[] {
  return keys.map((key) => {
    const item: ProductSlide = galleryRaw[key];
    if (!item) throw new Error(`Missing gallery key: ${String(key)}`);
    const { src, alt, caption, captionDesc, width, height, videoSrc } = item;
    return {
      src,
      alt,
      caption,
      captionDesc,
      width,
      height,
      ...(videoSrc ? { videoSrc, kind: 'video' as const } : {}),
    };
  });
}

const showcaseSlides = slide(...SHOWCASE_GALLERY_KEYS);

const hwidGalleryRaw = {
  hwidSerialCheck: {
    src: '/images/hwid-spoofer/hwid-spoofer-serial-check-panel.webp',
    width: 1024,
    height: 576,
    alt: 'Device window listing DISK, MOBO, Display, UUID, GPU, and Network as changed or unchanged.',
    caption: 'Serial check rows',
    captionDesc: 'After a spoof cycle, each row says whether that hardware value changed.',
  },
  hwidUefiSpoof: {
    src: '/images/hwid-spoofer/hwid-spoofer-uefi-spoof-panel.webp',
    width: 1024,
    height: 576,
    alt: 'Device window with Permanent Spoof, GPU spoof on, ethernet spoof off, and a seed field.',
    caption: 'Firmware controls',
    captionDesc: 'From this firmware screen you can switch GPU or ethernet spoofing, type a seed, and apply a permanent change.',
  },
} satisfies Record<
  string,
  { src: string; alt: string; caption: string; captionDesc: string; width: number; height: number; videoSrc?: string }
>;

type HwidGalleryKey = keyof typeof hwidGalleryRaw;

function hwidSlide(...keys: HwidGalleryKey[]): ProductSlide[] {
  return keys.map((key) => {
    const item: ProductSlide = hwidGalleryRaw[key];
    const { src, alt, caption, captionDesc, width, height, videoSrc } = item;
    return {
      src,
      alt,
      caption,
      captionDesc,
      width,
      height,
      ...(videoSrc ? { videoSrc, kind: 'video' as const } : {}),
    };
  });
}

const hwidShowcaseSlides = hwidSlide(...HWID_GALLERY_KEYS);

const skinChangerShowcaseSlides: ProductSlide[] = [
  {
    src: '/images/skin-changer/skin-changer.webp',
    width: 1213,
    height: 682,
    alt: 'Shield mark labeled Skin Changer, with crossed rifles, revolvers, and star highlights.',
    caption: 'Cosmetic mark',
    captionDesc: 'Weapon finishes, character outfits, and knife styles are drawn on your screen alone.',
  },
];

function slugFromHref(href: string): string {
  const normalized = href.replace(/^\//, '').replace(/\/$/, '');
  for (const slug of ALL_UTILITY_PRODUCT_SLUGS) {
    if (normalized === slug || normalized.endsWith(`/${slug}`)) return slug;
  }
  const segment = href.replace(productBase, '').replace(/^\//, '').replace(/\/$/, '');
  if (!segment || segment === 'cheats' || segment === 'product') {
    return CHEATS_PRIMARY_SLUG;
  }
  return segment;
}

const tierAbout: Record<string, ProductPage['about']> = {
  "elite": [
    {
      "type": "p",
      "text": "Find crucial supplies, build a clearer picture of enemy activity and review the aiming tools before committing to a HUNGER setup. This is a product for the multiplayer survival experience. The published feature scope is more useful than assumptions based on another game’s cheat menu."
    },
    {
      "type": "h2",
      "text": "Awareness for exploration and encounters"
    },
    {
      "type": "p",
      "text": "[Resource ESP](/blog/hunger-resource-esp/) marks locations of resources and key items. Its practical appeal is reducing the time spent searching without a lead, especially when your next crafting objective needs supplies. Player ESP and enemy radar address enemy awareness. The exact marker fields, detection range and radar display are not specified."
    },
    {
      "type": "h2",
      "text": "Combat assistance with clear boundaries"
    },
    {
      "type": "p",
      "text": "Aimbot is advertised for precision in fights, and separate recoil layers are named alongside it. There is no documented bone selection, field-of-view control, smoothing, targeting mode or activation key. The Melee module is listed separately, so it should not be read as a promise of melee aimbot, extended reach or automatic attacks."
    },
    {
      "type": "h2",
      "text": "Additional modules to evaluate"
    },
    {
      "type": "p",
      "text": "Health, Crafting and Auto-avoidance appear in the module list. The description does not establish health manipulation, automatic crafting or what Auto-avoidance avoids. [Stream-proof](/blog/stream-proof-overlay-limits/) suggests capture-related overlay behavior, but supported recording software and reliability are unconfirmed. Clarify these details with support rather than relying on the module names alone."
    }
  ]
};

const tierBodies: Record<string, ProductPage['body']> = {
  "elite": [
    {
      "type": "h2",
      "text": "Windows settings come first"
    },
    {
      "type": "p",
      "text": "Use Windows 10 or 11 with [HVCI and Core Isolation](/blog/hunger-windows-requirements/) on, together with TPM and Secure Boot on. These are product requirements from the supplied description. They do not establish the game’s own minimum hardware specification or mean every Windows installation is compatible. Keep the stated protections enabled; conflicting setup advice should be resolved with support."
    },
    {
      "type": "h2",
      "text": "Cloud DMA is a separate setup decision"
    },
    {
      "type": "p",
      "text": "Full functionality on supported builds requires [Cloud DMA](/cloud-dma/). Its separate product page describes a single-PC Hyper-V environment with CPU virtualization, memory and connectivity requirements. GREENWARD, Static Server and AWS are additional required purchases for that infrastructure. Do not assume a main-product license includes those services."
    },
    {
      "type": "h2",
      "text": "Before continuing to checkout"
    },
    {
      "type": "p",
      "text": "Confirm the current HUNGER build, platform coverage, access terms, delivery method and installation guide. This page does not document a loader hotkey, saved configurations or an installation sequence. The purchase button opens external checkout, where current purchase options and terms are shown."
    },
    {
      "type": "h2",
      "text": "Updates and account consequences"
    },
    {
      "type": "p",
      "text": "The supplied product description mentions regular compatibility updates, but gives no schedule. A game or anti-cheat update can change behavior. Ask for build-specific confirmation after a patch. Third-party cheat software may violate game terms, and account penalties remain possible even when an overlay is advertised as stream-proof."
    }
  ]
};

const utilityBodies: Record<string, ProductPage['body']> = {
  "hwid-spoofer": [
    {
      "type": "h2",
      "text": "Flags that stay with the machine"
    },
    {
      "type": "p",
      "text": "The utility’s listed scope includes disk serials, network MAC addresses, GPU identifiers and related hardware fingerprints. These fields concern the machine. Changing them does not edit the game account’s sanction record or establish permission to return to a service. If a login fails, collect the exact error and use the game’s official account and service guidance to identify the cause first."
    },
    {
      "type": "h2",
      "text": "Anti-cheat families written on this page"
    },
    {
      "type": "p",
      "text": "The catalog lists Riot Vanguard, Easy Anti-Cheat, BattlEye, Ricochet, ACE and Javelin among its published coverage notes. A family name is not a promise for every title, hardware combination or current build. Confirm the precise game and configuration with support. Do not infer HUNGER support from another title’s listing."
    },
    {
      "type": "h2",
      "text": "Cleanup that ships with the license"
    },
    {
      "type": "p",
      "text": "A trace cleaner is included with this utility. Follow its current instructions for the identifier change and cleanup order; do not invent a sequence from a screenshot. Review what changes persist and what preparation is required before using firmware-related controls."
    },
    {
      "type": "h2",
      "text": "Requirements on this PC"
    },
    {
      "type": "p",
      "text": "The listed setup is 64-bit Windows 10 or 11 with administrator access, internet connectivity, HVCI and Core Isolation enabled, and TPM and Secure Boot enabled. Confirm these requirements and any device-specific guidance before purchasing. This utility does not guarantee account recovery or protection from further penalties."
    }
  ],
  "cloud-dma": [
    {
      "type": "h2",
      "text": "Hyper-V setup on one PC"
    },
    {
      "type": "p",
      "text": "The guided installer provisions a Hyper-V environment on the gaming PC and activates the service over an encrypted connection. This is an infrastructure product, with its own Windows edition, virtualization and connectivity requirements. Its presence does not establish an undocumented read method, detection result or performance benefit for HUNGER."
    },
    {
      "type": "h2",
      "text": "What you need before checkout"
    },
    {
      "type": "p",
      "text": "GREENWARD, Static Server and AWS are each required and purchased separately. Review the current access terms for those services as well as the Cloud DMA license. The catalog lists lifetime access for Cloud DMA itself; that does not make separate services free or establish their billing terms."
    },
    {
      "type": "h2",
      "text": "Check Windows, memory and connectivity"
    },
    {
      "type": "p",
      "text": "Use 64-bit Windows 10 or 11 with Hyper-V available; Pro, Enterprise or Education is recommended. CPU virtualization must be enabled. The listed memory minimum is 8 GB, with 16 GB recommended. HVCI, Core Isolation, TPM and Secure Boot must be enabled, and stable broadband is required for activation and ongoing connectivity."
    },
    {
      "type": "h2",
      "text": "Confirm the supported HUNGER build"
    },
    {
      "type": "p",
      "text": "The main-product description makes Cloud DMA necessary for full functionality on supported builds. It does not say which partial functions work without it or provide the integration steps. Ask support for the current supported configuration before purchase. External DMA-device and second-physical-PC setups are outside this product’s stated scope."
    }
  ],
  "skin-changer": [
    {
      "type": "h2",
      "text": "What the client draws"
    },
    {
      "type": "p",
      "text": "The catalog lists premium weapon finishes, character outfits and rare knife styles for supported titles. A lightweight client draws these looks during a session. This is a way to explore appearance options locally, with the available library determined by the current supported-game list."
    },
    {
      "type": "h2",
      "text": "Seen on your display alone"
    },
    {
      "type": "p",
      "text": "A preview is not an inventory entitlement. It does not grant ownership, marketplace value or a transferable item, and other players are not expected to see it. Closing the client removes the visuals. Keep that distinction clear when comparing this utility with purchasing an actual cosmetic in a game."
    },
    {
      "type": "h2",
      "text": "The supported list can move"
    },
    {
      "type": "p",
      "text": "Confirm the exact title, build and cosmetic category before checkout. Patches can alter what the client supports. HUNGER cosmetic support is not documented in the main-product summary, and this separate catalog page does not establish it. Third-party cosmetic clients can still conflict with game terms and result in account action."
    },
    {
      "type": "h2",
      "text": "PC setup for the cosmetic client"
    },
    {
      "type": "p",
      "text": "The listed requirements include Windows 10 or 11, HVCI and Core Isolation enabled, TPM and Secure Boot enabled, internet connectivity and access to the cosmetic loader after purchase. Review current delivery and license terms at checkout. The utility remains separate from Hunger Cheats and Cloud DMA."
    }
  ]
};

const productContent: Record<
  string,
  Pick<ProductPage, 'overview' | 'images' | 'fullFeatures' | 'goodToKnow' | 'limitations' | 'systemRequirements'>
> = {
  "elite": {
    "images": showcaseSlides,
    "goodToKnow": "Cloud DMA is required for full functionality on supported builds and is not described as bundled. Ask support for the supported game version, delivery process and installation instructions before purchase.",
    "limitations": "Cheat software can violate the game’s terms and lead to account penalties. No undetectability, ban protection, performance result or patch-support guarantee is established. Steam-only support, specific controls and exact module behavior are not confirmed.",
    "systemRequirements": [
      {
        "icon": "reqWindows",
        "text": "Windows 10 or Windows 11 on PC."
      },
      {
        "icon": "reqShieldGuide",
        "text": "HVCI and Core Isolation enabled in Windows Security."
      },
      {
        "icon": "reqSettings",
        "text": "TPM and Secure Boot enabled in firmware."
      },
      {
        "icon": "reqSettings",
        "text": "Separate Cloud DMA required for full functionality on supported builds."
      },
      {
        "icon": "reqWifi",
        "text": "Confirm supported game build, delivery and setup instructions before purchase."
      }
    ],
    "fullFeatures": [
      "Player ESP",
      "Resource ESP",
      "Enemy radar",
      "Aimbot",
      "Separate recoil layers (details unconfirmed)",
      "Melee module (scope unconfirmed)",
      "Health module (scope unconfirmed)",
      "Crafting module (scope unconfirmed)",
      "Auto-avoidance (scope unconfirmed)",
      "Stream-proof overlay capability (capture support unconfirmed)"
    ],
    "overview": {
      "title": "HUNGER tools for resources, threats and combat",
      "paragraphs": [
        "HUNGER puts exploration, gathering and combat in the same expedition. Hunger Cheats brings player ESP, resource ESP and enemy radar together so you can evaluate both supplies and threats. Resource finding is aimed at locating crucial items; it does not establish automatic collection, exact loot categories or guaranteed routes.",
        "The combat offering leads with aimbot and advertised separate recoil layers. Melee, Health, Crafting, Auto-avoidance and Stream-proof are also listed. Their names identify the advertised modules; detailed controls and behavior are not documented. If one of those capabilities determines your purchase, get its exact scope confirmed first.",
        "Windows 10 and Windows 11 are supported, with HVCI, Core Isolation, TPM and Secure Boot enabled. Cloud DMA is required separately for full functionality on supported builds. Check its own Hyper-V, virtualization and service requirements before planning your setup."
      ]
    }
  },
  "hwid-spoofer": {
    "images": hwidShowcaseSlides,
    "goodToKnow": "Confirm your title, hardware and current instructions before making identifier changes. The utility and its cleaner are a separate license from Hunger Cheats.",
    "limitations": "Identifier changes do not lift account sanctions. Compatibility can change after vendor updates, and use may conflict with game terms. HUNGER compatibility is not established by this listing.",
    "systemRequirements": [
      {
        "icon": "reqWindows",
        "text": "Windows 10 or 11, 64-bit."
      },
      {
        "icon": "reqShieldGuide",
        "text": "In Windows Security, HVCI and Core Isolation on."
      },
      {
        "icon": "reqSettings",
        "text": "Administrator rights for the spoof and the cleaner."
      },
      {
        "icon": "reqWifi",
        "text": "Internet that stays up for activation and updates."
      },
      {
        "icon": "reqSettings",
        "text": "TPM and Secure Boot on, in BIOS/UEFI."
      }
    ],
    "fullFeatures": [
      "Disk serial rewrite",
      "MAC address rewrite",
      "GPU identifier rewrite",
      "Related hardware fingerprints",
      "Trace cleaner in the license",
      "ACE, Javelin, and comparable stacks",
      "Riot Vanguard (Valorant)",
      "BattlEye",
      "Easy Anti-Cheat",
      "Ricochet (Call of Duty)"
    ],
    "overview": {
      "title": "A refresh when the block is this PC",
      "paragraphs": [
        "HWID Spoofer is a separate utility for changing listed hardware identifiers, including disk serials, MAC addresses, GPU IDs and related fingerprints. The license includes a trace cleaner. Its purpose concerns the device’s reported identity; it does not remove a sanction stored on an account.",
        "Start with a confirmed diagnosis. A failed login can have several causes, and it does not by itself prove a hardware restriction. Check the intended title against current support information before purchase. The HUNGER product brief does not document this utility as a dependency or establish HUNGER coverage. Read the [device and account distinction](/blog/hwid-spoofer-account-and-device/) before choosing a hardware utility."
      ]
    }
  },
  "cloud-dma": {
    "images": [
      {
        "src": "/images/cloud-dma/product.webp",
        "width": 400,
        "height": 400,
        "alt": "Cloud DMA icon with a glowing purple and blue cloud",
        "caption": "Single-PC setup",
        "captionDesc": "Hyper-V runs on the gaming PC and connects to the service for activation."
      }
    ],
    "goodToKnow": "GREENWARD, Static Server and AWS are each required and purchased separately.",
    "limitations": "Cloud DMA is the infrastructure layer. It is designed for one PC. Setups that require an external DMA device or a second physical computer are outside its scope.",
    "systemRequirements": [
      {
        "icon": "reqWindows",
        "text": "64-bit Windows 10 or 11 with Hyper-V available. Pro, Enterprise or Education is recommended."
      },
      {
        "icon": "reqSettings",
        "text": "Intel VT-x or AMD-V enabled in firmware, with TPM and Secure Boot on."
      },
      {
        "icon": "reqShieldGuide",
        "text": "HVCI and Core Isolation enabled in Windows Security."
      },
      {
        "icon": "reqSettings",
        "text": "At least 8 GB RAM. 16 GB is recommended."
      },
      {
        "icon": "reqWifi",
        "text": "Stable broadband for activation and ongoing connectivity."
      }
    ],
    "fullFeatures": [
      "Single-PC setup",
      "Guided Hyper-V installation",
      "Encrypted activation",
      "Lifetime access"
    ],
    "overview": {
      "title": "Cloud DMA on one Windows PC",
      "paragraphs": [
        "Cloud DMA provides the separate infrastructure required for full [Hunger Cheats functionality](/cheats/) on supported builds. It runs a Hyper-V virtual environment on the gaming PC, with guided installation and encrypted activation. The catalog describes a single-PC setup rather than a second physical computer.",
        "Check the complete setup scope before buying: GREENWARD, Static Server and AWS are additional required purchases. A Hunger Cheats license does not establish inclusion of Cloud DMA or these services. Confirm how the supported HUNGER build connects to the infrastructure and obtain its current instructions. The [HUNGER Cloud DMA dependency guide](/blog/hunger-cloud-dma-dependency/) separates the main license from the required environment."
      ]
    }
  },
  "skin-changer": {
    "images": skinChangerShowcaseSlides,
    "goodToKnow": "Local previews affect your display and do not add items to an account inventory. Confirm game coverage before purchasing; Skin Changer is not documented as part of Hunger Cheats.",
    "limitations": "Other players are not expected to see local previews. Cosmetics disappear when the client closes and cannot be traded. Game or Windows updates can affect coverage. Account action remains possible; HUNGER support is unconfirmed.",
    "systemRequirements": [
      {
        "icon": "reqWindows",
        "text": "Windows 10 or 11, 64-bit."
      },
      {
        "icon": "reqShieldGuide",
        "text": "Core Isolation and HVCI enabled in Windows Security."
      },
      {
        "icon": "reqSettings",
        "text": "Secure Boot and TPM enabled in BIOS/UEFI."
      },
      {
        "icon": "reqWifi",
        "text": "Internet, plus loader access, after you purchase."
      }
    ],
    "fullFeatures": [
      "Presets for premium weapon finishes",
      "Presets for character outfits",
      "Presets for rare knife styles",
      "Coverage across major titles",
      "A lightweight client on this PC",
      "Cosmetic drawing on this screen only",
      "Monthly and lifetime cosmetic licenses",
      "Windows 10 and Windows 11 support"
    ],
    "overview": {
      "title": "Finishes drawn here, not bought one by one",
      "paragraphs": [
        "Skin Changer draws weapon finishes, character outfits and knife styles locally in supported games. The value is access to a cosmetic preview library on your display without buying each real inventory item. The preview remains a [client-side visual](/blog/skin-changer-local-cosmetics/).",
        "Nothing in this listing establishes HUNGER compatibility. Ask support whether your exact title and cosmetic type are currently covered before choosing this separate utility. A cosmetic preview does not create an item you can own, trade or transfer."
      ]
    }
  }
};

const utilityAcquisitionSteps: Record<UtilityProductSlug, AcquisitionStep[]> = {
  [HWID_SPOOFER_SLUG]: hwidAcquisitionSteps,
  [CLOUD_DMA_SLUG]: cloudDmaAcquisitionSteps,
  [SKIN_CHANGER_SLUG]: skinChangerAcquisitionSteps,
};

const utilityAcquisitionTitles: Record<UtilityProductSlug, string> = {
  [HWID_SPOOFER_SLUG]: 'Order for this HWID license',
  [CLOUD_DMA_SLUG]: 'Setting up Cloud DMA',
  [SKIN_CHANGER_SLUG]: 'Before the cosmetic client',
};

function buildTierPages(t: Translations): ProductPage[] {
  return t.cheats.items.map((cheat) => {
    const slug = slugFromHref(cheat.href);
    const content = productContent[slug];
    const displayName = CHEAT_PRODUCT_NAME;
    return {
      slug,
      kind: 'tier',
      badge: cheat.badge,
      tier: cheat.tier,
      name: cheat.name,
      title: cheat.title,
      subtitle: cheat.heroDesc ?? cheat.desc,
      desc: cheat.desc,
      features: cheat.features,
      more: cheat.more,
      variant: cheat.variant,
      buyUrl: checkoutForSlug(slug),
      images: content.images,
      overview: content.overview,
      acquisition: acquisitionFor(displayName),
      goodToKnow: content.goodToKnow,
      limitations: content.limitations,
      fullFeatures: content.fullFeatures,
      systemRequirements: content.systemRequirements,
      about: tierAbout[slug],
      body: tierBodies[slug] ?? [],
      relatedBlogSlugs: productRelatedBlogSlugs[slug] ?? [],
      relatedForumSlugs: productRelatedForumSlugs[slug] ?? [],
    };
  });
}

function findProductCard(t: Translations, slug: UtilityProductSlug) {
  const match = (items: Translations['products']['items']) =>
    items.find((item) => slugFromHref(item.href) === slug);
  return match(t.products.items) ?? match(getTranslations('en').products.items);
}

function buildUtilityPages(t: Translations): ProductPage[] {
  return UTILITY_PRODUCT_SLUGS.flatMap((slug) => {
    const product = findProductCard(t, slug);
    const content = productContent[slug];
    if (!product || !content) return [];

    return [
      {
        slug,
        kind: 'utility' as const,
        badge: product.badge,
        category: product.category,
        name: product.title,
        title: product.title,
        subtitle: product.subtitle,
        desc: product.desc,
        features: product.features,
        more: Math.max(0, content.fullFeatures.length - product.features.length),
        buyUrl: checkoutForSlug(slug),
        images: content.images,
        overview: content.overview,
        acquisition: {
          title: utilityAcquisitionTitles[slug],
          steps: utilityAcquisitionSteps[slug],
        },
        goodToKnow: content.goodToKnow,
        limitations: content.limitations,
        fullFeatures: content.fullFeatures,
        systemRequirements: content.systemRequirements,
        body: utilityBodies[slug] ?? [],
        relatedBlogSlugs: productRelatedBlogSlugs[slug] ?? [],
        relatedForumSlugs: productRelatedForumSlugs[slug] ?? [],
      },
    ];
  });
}

export function getProductPages(locale: SiteLocale): ProductPage[] {
  const t = getTranslations(locale);
  return [...buildTierPages(t), ...buildUtilityPages(t)].map((page) =>
    deepApplySiteTokens(applyProductCopy(page, locale)),
  );
}

export function getCheatPages(locale: SiteLocale) {
  return getProductPages(locale).filter((p) => p.kind === 'tier');
}

export function getProductPage(slug: string, locale: SiteLocale) {
  return getProductPages(locale).find((p) => p.slug === slug);
}

/** Tier slugs for sitemap extras, store lives at `PRODUCT_BASE` only. */
export function getAllProductSlugs(): string[] {
  const slugs = getAllCheatSlugs();
  const catalog = new Set<string>(CHEAT_PRODUCT_SLUGS);
  for (const slug of slugs) {
    if (!catalog.has(slug as (typeof CHEAT_PRODUCT_SLUGS)[number])) {
      throw new Error(`Cheat slug "${slug}" missing from CHEAT_PRODUCT_SLUGS in src/config/catalog.ts`);
    }
  }
  return [];
}

export function getHwidSpooferPage(locale: SiteLocale) {
  return getProductPage(HWID_SPOOFER_SLUG, locale);
}

export function getUtilityPages(locale: SiteLocale) {
  return getProductPages(locale).filter((p) => p.kind === 'utility');
}

export function utilityProductPath(slug: UtilityProductSlug): string {
  return UTILITY_PRODUCT_PATHS[slug];
}

export function getAllCheatSlugs() {
  return getCheatPages('en').map((p) => p.slug);
}

export function getHeroSlides(locale: SiteLocale): ProductSlide[] {
  if (locale === 'en') return showcaseSlides;
  const gallery = productCopyByLocale[locale].gallery;
  return showcaseSlides.map((slide, index) => {
    const copy = gallery[index];
    if (!copy) return slide;
    return { ...slide, alt: copy.alt, caption: copy.caption, captionDesc: copy.captionDesc };
  });
}

const productCopyByLocale: Record<Exclude<SiteLocale, 'en'>, ProductCopyBundle> = {
  es: esProductCopy as ProductCopyBundle,
  de: deProductCopy as ProductCopyBundle,
  fr: frProductCopy as ProductCopyBundle,
};

function acquisitionTitleFor(productName: string) {
  return `How to get ${productName}`;
}

function buildEnglishProductCopyBundle(): ProductCopyBundle {
  const tierSlugs = ['elite'] as const;
  const utilitySlugs = ALL_UTILITY_PRODUCT_SLUGS;

  const tiers = Object.fromEntries(
    tierSlugs.map((slug) => {
      const content = productContent[slug];
      const displayName = CHEAT_PRODUCT_NAME;
      return [
        slug,
        {
          about: tierAbout[slug],
          body: tierBodies[slug] ?? [],
          overview: content.overview,
          goodToKnow: content.goodToKnow,
          limitations: content.limitations,
          acquisitionTitle: acquisitionTitleFor(displayName),
        },
      ];
    }),
  ) as ProductCopyBundle['tiers'];

  const utilities = Object.fromEntries(
    utilitySlugs.map((slug) => {
      const content = productContent[slug];
      return [
        slug,
        {
          body: utilityBodies[slug] ?? [],
          overview: content.overview,
          goodToKnow: content.goodToKnow,
          limitations: content.limitations,
          acquisitionTitle: utilityAcquisitionTitles[slug],
          acquisitionSteps: utilityAcquisitionSteps[slug],
          systemRequirements: content.systemRequirements.map((r) => r.text),
        },
      ];
    }),
  ) as ProductCopyBundle['utilities'];

  return {
    sharedGoodToKnow,
    sharedLimitations,
    acquisitionSteps: defaultAcquisitionSteps.map(({ num, title, desc }) => ({ num, title, desc })),
    systemRequirements: mainProductSystemRequirements.map((r) => r.text),
    gallery: Object.values(galleryRaw).map(({ alt, caption, captionDesc }) => ({
      alt,
      caption,
      captionDesc,
    })),
    tiers,
    utilities,
  };
}

registerProductCopyBundle(buildEnglishProductCopyBundle());

export const heroSlides = getHeroSlides('en');

function productCopyFor(locale: SiteLocale): ProductCopyBundle {
  if (locale === 'en') return getProductCopyBundle();
  return productCopyByLocale[locale];
}

function applyProductCopy(page: ProductPage, locale: SiteLocale): ProductPage {
  if (locale === 'en') return page;
  const copy = productCopyFor(locale);
  const bucket = page.kind === 'tier' ? copy.tiers[page.slug] : copy.utilities[page.slug];
  if (!bucket) return page;

  const isTier = page.kind === 'tier';
  const localizedSteps = isTier ? copy.acquisitionSteps : 'acquisitionSteps' in bucket ? bucket.acquisitionSteps : undefined;
  const localizedRequirements = isTier
    ? copy.systemRequirements
    : 'systemRequirements' in bucket
      ? bucket.systemRequirements
      : undefined;

  const acquisition: ProductAcquisition = {
    title: bucket.acquisitionTitle,
    steps: localizedSteps?.map((step) => ({ ...step })) ?? page.acquisition.steps,
  };

  const localizedGallery = isTier ? copy.gallery : 'gallery' in bucket ? bucket.gallery : undefined;
  const images = localizedGallery
    ? page.images.map((slide, index) => {
        const g = localizedGallery[index];
        if (!g) return slide;
        return { ...slide, alt: g.alt, caption: g.caption, captionDesc: g.captionDesc };
      })
    : page.images;
  const fullFeatures =
    'fullFeatures' in bucket && bucket.fullFeatures?.length ? bucket.fullFeatures : page.fullFeatures;

  const systemRequirements = page.systemRequirements.map((req, index) => ({
    ...req,
    text: localizedRequirements?.[index] ?? req.text,
  }));

  return {
    ...page,
    overview: bucket.overview,
    body: bucket.body,
    about: 'about' in bucket ? bucket.about : page.about,
    goodToKnow: bucket.goodToKnow,
    limitations: bucket.limitations,
    acquisition,
    images,
    fullFeatures,
    systemRequirements,
  };
}
