export const HEADER_TEST_IDS = {
  root: "site-header",
  homeLink: "site-header-home-link",
  desktopNav: "site-header-desktop-nav",
  navLink: "site-header-nav-link",
  enquireLink: "site-header-enquire-link",
  mobileEnquireLink: "site-header-mobile-enquire-link",
  menuButton: "site-header-menu-button",
  mobileMenu: "site-header-mobile-menu",
  mobileLink: "site-header-mobile-link",
} as const;

export const HEADER_COPY = {
  homeLabel: "Bharath Finds — home",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  mainNavLabel: "Main",
  mobileNavLabel: "Mobile",
  menuEyebrow: "Menu",
  contactEyebrow: "Write to us",
} as const;

export const HEADER_SCROLL = {
  /** At or above this scroll position the header is "at top" (transparent). */
  topThreshold: 24,
  /** The header only hides once the reader is past the first screen of content. */
  hideAfter: 320,
  /** Ignore tiny scroll jitters below this many pixels. */
  minDelta: 6,
} as const;

/** Elements made inert while the mobile menu is open, so focus stays inside it. */
export const INERT_WHEN_MENU_OPEN = ["main-content", "site-footer"] as const;

export const MOBILE_MENU_ID = "mobile-menu";
