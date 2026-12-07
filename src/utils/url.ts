import { ENQUIRE_QUERY, ENQUIRE_TOPICS, ROUTES, type EnquireTopic } from "@/constants/routes";

/** Link to /enquire with the product field prefilled. */
export function enquireAboutProduct(productName: string): string {
  const params = new URLSearchParams({ [ENQUIRE_QUERY.product]: productName });
  return `${ROUTES.enquire}?${params.toString()}`;
}

/** Link to /enquire with the message prefilled for a known topic. */
export function enquireAboutTopic(topic: EnquireTopic): string {
  const params = new URLSearchParams({ [ENQUIRE_QUERY.topic]: topic });
  return `${ROUTES.enquire}?${params.toString()}`;
}

export function mailtoHref(email: string, subject?: string): string {
  return subject ? `mailto:${email}?subject=${encodeURIComponent(subject)}` : `mailto:${email}`;
}

/** True when `pathname` is `href` or a page nested under it. The home route only matches itself. */
export function isActivePath(pathname: string, href: string): boolean {
  if (href === ROUTES.home) return pathname === ROUTES.home;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function isKnownTopic(value: string | null): value is EnquireTopic {
  return value !== null && Object.values<string>(ENQUIRE_TOPICS).includes(value);
}
