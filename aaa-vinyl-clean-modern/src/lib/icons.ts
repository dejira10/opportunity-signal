/**
 * Shared icon path registry.
 *
 * The single source for the small outline glyphs drawn across the site. Each
 * value is the `d` attribute of a 24×24 `currentColor` stroke path (several
 * subpaths in one string where a glyph has parts), drawn by
 * `src/components/ui/Icon.astro`:
 *
 *   <Icon name="phone" class="size-4" />
 *   <Icon path={serviceIconPath(service.icon)} />
 *
 * `iconPath` falls back to `check` for an unknown or missing name, so an
 * empty data field never renders a blank glyph.
 */
export type IconName = keyof typeof ICON_PATHS;

export const ICON_PATHS = {
  quote:        "M3 5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2H5a2 2 0 01-2-2V5zM8 11h8M8 15h5",
  calendar:     "M8 7V3m8 4V3M3 11h18M5 5h14a2 2 0 012 2v12a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2z",
  check:        "M9 12l2 2 4-4M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  tick:         "M5 12.5l4.5 4.5L19 7",
  phone:        "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z",
  wrench:       "M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z",
  shield:       "M9 12l2 2 4-4M12 2L4 6v6c0 5.5 3.84 10.74 8 12 4.16-1.26 8-6.5 8-12V6l-8-4z",
  arrowRight:   "M5 12h14M13 6l6 6-6 6",
  arrowLeft:    "M19 12H5M11 18l-6-6 6-6",
  arrowUpRight: "M7 17L17 7M8 7h9v9",
  message:      "M21 12a8 8 0 01-11.6 7.14L4 20l1-4.4A8 8 0 1121 12z",
  mail:         "M4 6h16a1 1 0 011 1v10a1 1 0 01-1 1H4a1 1 0 01-1-1V7a1 1 0 011-1zM3.5 7l8.5 6 8.5-6",
  pin:          "M12 21s-7-6.2-7-11.5a7 7 0 1114 0C19 14.8 12 21 12 21zM12 12.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z",
  clock:        "M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2",
  bolt:         "M13 2L4 14h7l-1 8 9-12h-7l1-8z",
  home:         "M3 11l9-7 9 7M5 9.5V20h5v-6h4v6h5V9.5",
  sparkle:      "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z",
  leaf:         "M5 19c0-8 5-13 15-14-1 10-6 15-14 15M5 19c3-4 6-7 10-9",
  users:        "M16 19v-1a4 4 0 00-4-4H7a4 4 0 00-4 4v1M9.5 10.5a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM21 19v-1a4 4 0 00-3-3.87M15.5 3.63a3.5 3.5 0 010 6.74",
  award:        "M12 15a6 6 0 100-12 6 6 0 000 12zM8.2 13.9L7 22l5-3 5 3-1.2-8.1",
  star:         "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3z",
  heart:        "M12 20s-7-4.4-9-9.3C1.7 7.3 4 4 7.4 4c2 0 3.6 1.1 4.6 2.7C13 5.1 14.6 4 16.6 4 20 4 22.3 7.3 21 10.7 19 15.6 12 20 12 20z",
  thumbsUp:     "M7 10v11M7 10l4-7a2 2 0 012 2v4h5.5a2 2 0 012 2.3l-1.2 7A2 2 0 0117.3 21H7M7 10H4v11h3",
  clipboard:    "M9 3.5h6v3H9zM7 5H5.5A1.5 1.5 0 004 6.5v13A1.5 1.5 0 005.5 21h13a1.5 1.5 0 001.5-1.5v-13A1.5 1.5 0 0018.5 5H17M8.5 13l2.5 2.5L16 11",
  map:          "M9 4L3 6.5v13.5l6-2.5 6 2.5 6-2.5V4l-6 2.5L9 4zM9 4v13.5M15 6.5V20",
  camera:       "M4 8h3l2-3h6l2 3h3a1 1 0 011 1v10a1 1 0 01-1 1H4a1 1 0 01-1-1V9a1 1 0 011-1zM12 17a4 4 0 100-8 4 4 0 000 8z",
  menu:         "M4 7h16M4 12h16M4 17h16",
  close:        "M6 6l12 12M18 6L6 18",
  chevronDown:  "M6 9l6 6 6-6",
  chevronRight: "M9 6l6 6-6 6",
  plus:         "M12 5v14M5 12h14",
  instagram:    "M7 3h10a4 4 0 014 4v10a4 4 0 01-4 4H7a4 4 0 01-4-4V7a4 4 0 014-4zM12 16a4 4 0 100-8 4 4 0 000 8zM17.5 6.5h.01",
  facebook:     "M15 3h-2.5A3.5 3.5 0 009 6.5V9H6.5v3.5H9V21h3.5v-8.5H15l.5-3.5h-3V7a1 1 0 011-1H15V3z",
};

const isIconName = (name: string): name is IconName => name in ICON_PATHS;

export const iconPath = (name?: string | null): string =>
  name !== undefined && name !== null && isIconName(name) ? ICON_PATHS[name] : ICON_PATHS.check;

/**
 * Service-category glyphs, keyed by `business.services[].icon`. Same 24×24
 * stroke format as above; an unknown key falls back to a plain check mark.
 */
export const SERVICE_ICON_PATHS: Record<string, string> = {
  siding: "M4 4h16v16H4zM4 9h16M4 14.5h16M10 4v5M15 9v5.5M8.5 14.5V20",
  window: "M4 3h16v18H4zM4 12h16M12 3v9M12 12v9",
  slider: "M3 4h18v17H3zM12 4v17M9 11.5v2.5M15 11.5v2.5",
  door:   "M6 3h12v18H6zM3 21h18M14.8 12.2v.6M9 6.5h6v3.5H9z",
  trim:   "M2.5 12L12 4l9.5 8M5.5 13.5L12 8l6.5 5.5M5.5 13.5V20M18.5 13.5V20",
  wrench: ICON_PATHS.wrench,
  pin:    ICON_PATHS.pin,
};

export const serviceIconPath = (key?: string | null): string =>
  SERVICE_ICON_PATHS[key ?? ""] ?? ICON_PATHS.tick;
