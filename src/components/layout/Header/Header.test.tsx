import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { PRIMARY_NAV } from "@/content/site";

import { headerPageObjects as po } from "./Header.pageObjects";
import { getHeaderTone, getNextHiddenState, isHeaderTransparent } from "./helper";

const navigation = vi.hoisted(() => ({ pathname: "/" }));
vi.mock("next/navigation", () => ({ usePathname: () => navigation.pathname }));

beforeEach(() => {
  navigation.pathname = "/";
  Object.defineProperty(window, "scrollY", { configurable: true, value: 0 });
});

afterEach(() => {
  document.documentElement.style.overflow = "";
});

describe("Header", () => {
  it("renders every primary link and the enquire action", () => {
    po.renderHeader();

    expect(po.getDesktopLinks()).toHaveLength(PRIMARY_NAV.length);
    expect(po.getEnquireLink()).toHaveAttribute("href", "/enquire");
  });

  it("keeps enquire one tap away on phones, and leaves it to the menu once that is open", async () => {
    po.renderHeader();
    expect(po.queryMobileEnquireLink()).toHaveAttribute("href", "/enquire");

    await po.toggleMenu();
    expect(po.queryMobileEnquireLink()).not.toBeInTheDocument();
  });

  it("marks the current section", () => {
    navigation.pathname = "/finds";
    po.renderHeader();

    expect(po.getCurrentDesktopLink()).toHaveAttribute("href", "/finds");
  });

  it("starts maroon-on-beige on inner pages too", () => {
    navigation.pathname = "/about";
    po.renderHeader();
    expect(po.getTone()).toBe("onLight");
  });

  it("starts maroon-on-transparent over the home page's light opening", () => {
    po.renderHeader();
    expect(po.getTone()).toBe("onLight");
  });

  it("turns solid once scrolled, tucks away on scroll down and returns on scroll up", async () => {
    po.renderHeader();

    await po.scrollTo(200);
    expect(po.getTone()).toBe("onLight");
    expect(po.isHidden()).toBe(false);

    await po.scrollTo(900);
    expect(po.isHidden()).toBe(true);

    await po.scrollTo(700);
    expect(po.isHidden()).toBe(false);
  });

  it("opens the mobile menu, locks scrolling and focuses the first link", async () => {
    po.renderHeader();

    await po.toggleMenu();

    expect(po.getMenuButton()).toHaveAttribute("aria-expanded", "true");
    expect(po.queryMobileMenu()).toBeInTheDocument();
    expect(po.isPageScrollLocked()).toBe(true);
    expect(po.hasFocus(po.getMobileLinks()[0])).toBe(true);
  });

  it("closes on Escape and hands focus back to the menu button", async () => {
    po.renderHeader();
    await po.toggleMenu();

    await po.pressEscape();
    await po.waitForMenuToClose();

    expect(po.getMenuButton()).toHaveAttribute("aria-expanded", "false");
    expect(po.hasFocus(po.getMenuButton())).toBe(true);
    expect(po.isPageScrollLocked()).toBe(false);
  });

  it("closes after following a menu link", async () => {
    po.renderHeader();
    await po.toggleMenu();

    await po.followMobileLink(1);
    await po.waitForMenuToClose();
  });
});

describe("header helpers", () => {
  it("is light-on-dark only while the menu is open", () => {
    expect(getHeaderTone({ isMenuOpen: true })).toBe("onDark");
    expect(getHeaderTone({ isMenuOpen: false })).toBe("onLight");
  });

  it("is transparent at the top or while the menu is open", () => {
    expect(isHeaderTransparent({ isAtTop: true, isMenuOpen: false })).toBe(true);
    expect(isHeaderTransparent({ isAtTop: false, isMenuOpen: true })).toBe(true);
    expect(isHeaderTransparent({ isAtTop: false, isMenuOpen: false })).toBe(false);
  });

  it("ignores scroll jitter and never hides while locked or near the top", () => {
    expect(getNextHiddenState({ currentY: 1000, previousY: 998, wasHidden: true, isLocked: false })).toBe(true);
    expect(getNextHiddenState({ currentY: 1000, previousY: 900, wasHidden: false, isLocked: true })).toBe(false);
    expect(getNextHiddenState({ currentY: 100, previousY: 50, wasHidden: false, isLocked: false })).toBe(false);
  });
});
