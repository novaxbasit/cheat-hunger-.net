import type { ForumPost } from './types';
import { enForumPosts } from './en-posts';

/** English conversations remain verbatim; surrounding metadata is localized. */
const metadata = [
  {
    "excerpt": "Exemple éditorial : Catégories et portée de l’ESP de ressources.",
    "metaTitle": "Catégories et portée de l’ESP de ressources | Exemple éditorial",
    "flair": "Exemple éditorial",
    "resourceLinks": [
      {
        "href": "/blog/hunger-resource-esp/",
        "label": "Portée de l’ESP de ressources"
      },
      {
        "href": "/cheats/",
        "label": "Exigences du produit"
      }
    ]
  },
  {
    "excerpt": "Exemple éditorial : Radar ennemi et ESP.",
    "metaTitle": "Radar ennemi et ESP | Exemple éditorial",
    "flair": "Exemple éditorial",
    "resourceLinks": [
      {
        "href": "/blog/hunger-radar-and-player-esp/",
        "label": "Différences entre radar et ESP"
      },
      {
        "href": "/cheats/",
        "label": "Exigences du produit"
      }
    ]
  },
  {
    "excerpt": "Exemple éditorial : Questions sur les commandes aimbot.",
    "metaTitle": "Questions sur les commandes aimbot | Exemple éditorial",
    "flair": "Exemple éditorial",
    "resourceLinks": [
      {
        "href": "/blog/hunger-combat-features/",
        "label": "Limites des modules de combat"
      },
      {
        "href": "/cheats/",
        "label": "Exigences du produit"
      }
    ]
  },
  {
    "excerpt": "Exemple éditorial : Sens des couches de recul distinctes.",
    "metaTitle": "Sens des couches de recul distinctes | Exemple éditorial",
    "flair": "Exemple éditorial",
    "resourceLinks": [
      {
        "href": "/blog/hunger-combat-features/",
        "label": "Limites des modules de combat"
      },
      {
        "href": "/cheats/",
        "label": "Exigences du produit"
      }
    ]
  },
  {
    "excerpt": "Exemple éditorial : Portée du module Melee.",
    "metaTitle": "Portée du module Melee | Exemple éditorial",
    "flair": "Exemple éditorial",
    "resourceLinks": [
      {
        "href": "/blog/hunger-combat-features/",
        "label": "Limites des modules de combat"
      },
      {
        "href": "/cheats/",
        "label": "Exigences du produit"
      }
    ]
  },
  {
    "excerpt": "Exemple éditorial : Affichage Health non confirmé.",
    "metaTitle": "Affichage Health non confirmé | Exemple éditorial",
    "flair": "Exemple éditorial",
    "resourceLinks": [
      {
        "href": "/blog/hunger-combat-features/",
        "label": "Limites des modules de combat"
      },
      {
        "href": "/cheats/",
        "label": "Exigences du produit"
      }
    ]
  },
  {
    "excerpt": "Exemple éditorial : Questions sur la fabrication.",
    "metaTitle": "Questions sur la fabrication | Exemple éditorial",
    "flair": "Exemple éditorial",
    "resourceLinks": [
      {
        "href": "/blog/hunger-crafting-and-resource-planning/",
        "label": "Fabrication et ressources"
      },
      {
        "href": "/cheats/",
        "label": "Exigences du produit"
      }
    ]
  },
  {
    "excerpt": "Exemple éditorial : Sens possible d’Auto-avoidance.",
    "metaTitle": "Sens possible d’Auto-avoidance | Exemple éditorial",
    "flair": "Exemple éditorial",
    "resourceLinks": [
      {
        "href": "/cheats/",
        "label": "Portée d’Auto-avoidance"
      }
    ]
  },
  {
    "excerpt": "Exemple éditorial : Capture et limites stream-proof.",
    "metaTitle": "Capture et limites stream-proof | Exemple éditorial",
    "flair": "Exemple éditorial",
    "resourceLinks": [
      {
        "href": "/blog/stream-proof-overlay-limits/",
        "label": "Limites de capture stream-proof"
      },
      {
        "href": "/cheats/",
        "label": "Exigences du produit"
      }
    ]
  },
  {
    "excerpt": "Exemple éditorial : Menu déduit des noms de fichiers.",
    "metaTitle": "Menu déduit des noms de fichiers | Exemple éditorial",
    "flair": "Exemple éditorial",
    "resourceLinks": [
      {
        "href": "/cheats/",
        "label": "Menu et périmètre des fonctions"
      }
    ]
  },
  {
    "excerpt": "Exemple éditorial : Protections Windows requises.",
    "metaTitle": "Protections Windows requises | Exemple éditorial",
    "flair": "Exemple éditorial",
    "resourceLinks": [
      {
        "href": "/blog/hunger-windows-requirements/",
        "label": "Liste de sécurité Windows"
      },
      {
        "href": "/cheats/",
        "label": "Exigences du produit"
      }
    ]
  },
  {
    "excerpt": "Exemple éditorial : Cloud DMA distinct et versions compatibles.",
    "metaTitle": "Cloud DMA distinct et versions compatibles | Exemple éditorial",
    "flair": "Exemple éditorial",
    "resourceLinks": [
      {
        "href": "/blog/hunger-cloud-dma-dependency/",
        "label": "Dépendance Cloud DMA expliquée"
      },
      {
        "href": "/cheats/",
        "label": "Exigences du produit"
      }
    ]
  },
  {
    "excerpt": "Exemple éditorial : Compatibilité Windows, plateforme et version.",
    "metaTitle": "Compatibilité Windows, plateforme et version | Exemple éditorial",
    "flair": "Exemple éditorial",
    "resourceLinks": [
      {
        "href": "/blog/hunger-update-compatibility-check/",
        "label": "Compatibilité après mises à jour"
      },
      {
        "href": "/cheats/",
        "label": "Exigences du produit"
      }
    ]
  },
  {
    "excerpt": "Exemple éditorial : Affirmations non vérifiées de sécurité et sanctions.",
    "metaTitle": "Affirmations non vérifiées de sécurité et sanctions | Exemple éditorial",
    "flair": "Exemple éditorial",
    "resourceLinks": [
      {
        "href": "/faq/",
        "label": "FAQ d’achat et risque de sanction"
      },
      {
        "href": "/cheats/",
        "label": "Exigences du produit"
      }
    ]
  },
  {
    "excerpt": "Exemple éditorial : Ressources et rythme de survie.",
    "metaTitle": "Ressources et rythme de survie | Exemple éditorial",
    "flair": "Exemple éditorial",
    "resourceLinks": [
      {
        "href": "/blog/hunger-resource-esp/",
        "label": "Portée de l’ESP de ressources"
      },
      {
        "href": "/cheats/",
        "label": "Exigences du produit"
      }
    ]
  }
];
export const frForumPosts: ForumPost[] = enForumPosts.map((post, index) => ({ ...post, ...metadata[index] }));
