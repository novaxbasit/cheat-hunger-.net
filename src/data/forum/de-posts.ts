import type { ForumPost } from './types';
import { enForumPosts } from './en-posts';

/** English conversations remain verbatim; surrounding metadata is localized. */
const metadata = [
  {
    "excerpt": "Redaktionelles Beispiel : Kategorien und Reichweite von Ressourcen-ESP.",
    "metaTitle": "Kategorien und Reichweite von Ressourcen-ESP | Redaktionelles Beispiel",
    "flair": "Redaktionelles Beispiel",
    "resourceLinks": [
      {
        "href": "/blog/hunger-resource-esp/",
        "label": "Umfang von Ressourcen-ESP"
      },
      {
        "href": "/cheats/",
        "label": "Produktvoraussetzungen"
      }
    ]
  },
  {
    "excerpt": "Redaktionelles Beispiel : Feindradar gegenüber ESP.",
    "metaTitle": "Feindradar gegenüber ESP | Redaktionelles Beispiel",
    "flair": "Redaktionelles Beispiel",
    "resourceLinks": [
      {
        "href": "/blog/hunger-radar-and-player-esp/",
        "label": "Unterschiede zwischen Radar und ESP"
      },
      {
        "href": "/cheats/",
        "label": "Produktvoraussetzungen"
      }
    ]
  },
  {
    "excerpt": "Redaktionelles Beispiel : Fragen zur Aimbot-Steuerung.",
    "metaTitle": "Fragen zur Aimbot-Steuerung | Redaktionelles Beispiel",
    "flair": "Redaktionelles Beispiel",
    "resourceLinks": [
      {
        "href": "/blog/hunger-combat-features/",
        "label": "Grenzen der Kampfmodule"
      },
      {
        "href": "/cheats/",
        "label": "Produktvoraussetzungen"
      }
    ]
  },
  {
    "excerpt": "Redaktionelles Beispiel : Bedeutung separater Rückstoßebenen.",
    "metaTitle": "Bedeutung separater Rückstoßebenen | Redaktionelles Beispiel",
    "flair": "Redaktionelles Beispiel",
    "resourceLinks": [
      {
        "href": "/blog/hunger-combat-features/",
        "label": "Grenzen der Kampfmodule"
      },
      {
        "href": "/cheats/",
        "label": "Produktvoraussetzungen"
      }
    ]
  },
  {
    "excerpt": "Redaktionelles Beispiel : Umfang des Melee-Moduls.",
    "metaTitle": "Umfang des Melee-Moduls | Redaktionelles Beispiel",
    "flair": "Redaktionelles Beispiel",
    "resourceLinks": [
      {
        "href": "/blog/hunger-combat-features/",
        "label": "Grenzen der Kampfmodule"
      },
      {
        "href": "/cheats/",
        "label": "Produktvoraussetzungen"
      }
    ]
  },
  {
    "excerpt": "Redaktionelles Beispiel : Unbestätigte Health-Anzeige.",
    "metaTitle": "Unbestätigte Health-Anzeige | Redaktionelles Beispiel",
    "flair": "Redaktionelles Beispiel",
    "resourceLinks": [
      {
        "href": "/blog/hunger-combat-features/",
        "label": "Grenzen der Kampfmodule"
      },
      {
        "href": "/cheats/",
        "label": "Produktvoraussetzungen"
      }
    ]
  },
  {
    "excerpt": "Redaktionelles Beispiel : Fragen zur Herstellungsmechanik.",
    "metaTitle": "Fragen zur Herstellungsmechanik | Redaktionelles Beispiel",
    "flair": "Redaktionelles Beispiel",
    "resourceLinks": [
      {
        "href": "/blog/hunger-crafting-and-resource-planning/",
        "label": "Herstellung und Ressourcenplanung"
      },
      {
        "href": "/cheats/",
        "label": "Produktvoraussetzungen"
      }
    ]
  },
  {
    "excerpt": "Redaktionelles Beispiel : Mögliche Bedeutung von Auto-avoidance.",
    "metaTitle": "Mögliche Bedeutung von Auto-avoidance | Redaktionelles Beispiel",
    "flair": "Redaktionelles Beispiel",
    "resourceLinks": [
      {
        "href": "/cheats/",
        "label": "Umfang von Auto-avoidance"
      }
    ]
  },
  {
    "excerpt": "Redaktionelles Beispiel : Aufnahme und Stream-proof-Grenzen.",
    "metaTitle": "Aufnahme und Stream-proof-Grenzen | Redaktionelles Beispiel",
    "flair": "Redaktionelles Beispiel",
    "resourceLinks": [
      {
        "href": "/blog/stream-proof-overlay-limits/",
        "label": "Stream-proof und Aufnahmegrenzen"
      },
      {
        "href": "/cheats/",
        "label": "Produktvoraussetzungen"
      }
    ]
  },
  {
    "excerpt": "Redaktionelles Beispiel : Menüstruktur aus Dateinamen abgeleitet.",
    "metaTitle": "Menüstruktur aus Dateinamen abgeleitet | Redaktionelles Beispiel",
    "flair": "Redaktionelles Beispiel",
    "resourceLinks": [
      {
        "href": "/cheats/",
        "label": "Menü und Funktionsumfang"
      }
    ]
  },
  {
    "excerpt": "Redaktionelles Beispiel : Erforderliche Windows-Schutzfunktionen.",
    "metaTitle": "Erforderliche Windows-Schutzfunktionen | Redaktionelles Beispiel",
    "flair": "Redaktionelles Beispiel",
    "resourceLinks": [
      {
        "href": "/blog/hunger-windows-requirements/",
        "label": "Windows-Sicherheitscheckliste"
      },
      {
        "href": "/cheats/",
        "label": "Produktvoraussetzungen"
      }
    ]
  },
  {
    "excerpt": "Redaktionelles Beispiel : Separates Cloud DMA und unterstützte Builds.",
    "metaTitle": "Separates Cloud DMA und unterstützte Builds | Redaktionelles Beispiel",
    "flair": "Redaktionelles Beispiel",
    "resourceLinks": [
      {
        "href": "/blog/hunger-cloud-dma-dependency/",
        "label": "Cloud-DMA-Abhängigkeit erklärt"
      },
      {
        "href": "/cheats/",
        "label": "Produktvoraussetzungen"
      }
    ]
  },
  {
    "excerpt": "Redaktionelles Beispiel : Windows-, Plattform- und Build-Kompatibilität.",
    "metaTitle": "Windows-, Plattform- und Build-Kompatibilität | Redaktionelles Beispiel",
    "flair": "Redaktionelles Beispiel",
    "resourceLinks": [
      {
        "href": "/blog/hunger-update-compatibility-check/",
        "label": "Kompatibilität nach Updates"
      },
      {
        "href": "/cheats/",
        "label": "Produktvoraussetzungen"
      }
    ]
  },
  {
    "excerpt": "Redaktionelles Beispiel : Unbestätigte Sicherheits- und Sperrrisikoaussagen.",
    "metaTitle": "Unbestätigte Sicherheits- und Sperrrisikoaussagen | Redaktionelles Beispiel",
    "flair": "Redaktionelles Beispiel",
    "resourceLinks": [
      {
        "href": "/faq/",
        "label": "FAQ zu Kauf und Sperrrisiko"
      },
      {
        "href": "/cheats/",
        "label": "Produktvoraussetzungen"
      }
    ]
  },
  {
    "excerpt": "Redaktionelles Beispiel : Ressourcensuche und Spieltempo.",
    "metaTitle": "Ressourcensuche und Spieltempo | Redaktionelles Beispiel",
    "flair": "Redaktionelles Beispiel",
    "resourceLinks": [
      {
        "href": "/blog/hunger-resource-esp/",
        "label": "Umfang von Ressourcen-ESP"
      },
      {
        "href": "/cheats/",
        "label": "Produktvoraussetzungen"
      }
    ]
  }
];
export const deForumPosts: ForumPost[] = enForumPosts.map((post, index) => ({ ...post, ...metadata[index] }));
