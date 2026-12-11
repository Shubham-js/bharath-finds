import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createElement } from "react";

import { Header } from "./Header";
import { HEADER_TEST_IDS } from "./constant";

export const headerPageObjects = {
  // --- setup ---
  renderHeader: () => render(createElement(Header)),

  // --- lookups ---
  getRoot: () => screen.getByTestId(HEADER_TEST_IDS.root),
  getTone: () => screen.getByTestId(HEADER_TEST_IDS.root).getAttribute("data-tone"),
  isHidden: () => screen.getByTestId(HEADER_TEST_IDS.root).className.includes("-translate-y-full"),
  getDesktopLinks: () => screen.getAllByTestId(HEADER_TEST_IDS.navLink),
  getCurrentDesktopLink: () =>
    screen.getAllByTestId(HEADER_TEST_IDS.navLink).find((link) => link.getAttribute("aria-current") === "page") ?? null,
  getEnquireLink: () => screen.getByTestId(HEADER_TEST_IDS.enquireLink),
  queryMobileEnquireLink: () => screen.queryByTestId(HEADER_TEST_IDS.mobileEnquireLink),
  getMenuButton: () => screen.getByTestId(HEADER_TEST_IDS.menuButton),
  queryMobileMenu: () => screen.queryByTestId(HEADER_TEST_IDS.mobileMenu),
  getMobileLinks: () => screen.getAllByTestId(HEADER_TEST_IDS.mobileLink),
  isPageScrollLocked: () => document.documentElement.style.overflow === "hidden",
  hasFocus: (element: HTMLElement) => document.activeElement === element,

  // --- actions ---
  toggleMenu: async () => {
    await userEvent.click(screen.getByTestId(HEADER_TEST_IDS.menuButton));
  },
  pressEscape: async () => {
    await userEvent.keyboard("{Escape}");
  },
  followMobileLink: async (index: number) => {
    await userEvent.click(screen.getAllByTestId(HEADER_TEST_IDS.mobileLink)[index]);
  },
  scrollTo: async (y: number) => {
    await act(async () => {
      Object.defineProperty(window, "scrollY", { configurable: true, value: y });
      fireEvent.scroll(window);
      await new Promise((resolve) => setTimeout(resolve, 0));
    });
  },
  waitForMenuToClose: () =>
    waitFor(() => {
      if (screen.queryByTestId(HEADER_TEST_IDS.mobileMenu)) throw new Error("Mobile menu is still open");
    }),
};
