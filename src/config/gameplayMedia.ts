/** Shared social preview uses the first approved menu image. */
export const DEFAULT_OG_GAMEPLAY_IMAGE = '/images/gameplay/hunger-world-menu.webp';
export const DEFAULT_OG_GAMEPLAY_ALT = "Approved HUNGER World menu image with Loot / Item ESP, Containers, name and distance options, and a 2D Radar panel.";
export const DEFAULT_OG_GAMEPLAY_ALTS = {
  en: DEFAULT_OG_GAMEPLAY_ALT,
  es: 'Imagen aprobada del menú World de HUNGER con Loot / Item ESP, Containers, nombres, distancias y un panel 2D Radar.',
  de: 'Freigegebenes HUNGER-World-Menübild mit Loot / Item ESP, Containers, Namens- und Entfernungsoptionen sowie 2D Radar.',
  fr: 'Image approuvée du menu World de HUNGER avec Loot / Item ESP, Containers, noms, distances et panneau 2D Radar.',
} as const;
export const DEFAULT_OG_GAMEPLAY_WIDTH = 1330;
export const DEFAULT_OG_GAMEPLAY_HEIGHT = 840;

/** Shared hero and main-product gallery order. */
export const SHOWCASE_GALLERY_KEYS = ['gpWorldMenu', 'gpAimbotMenu', 'gpMiscMenu'] as const;
