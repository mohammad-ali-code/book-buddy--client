/**
 * A nav item is active on its own route and on any nested route below it.
 * The home link only matches the root, otherwise it would light up everywhere.
 */
const isActiveHref = (pathname: string, href: string) => {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
};

export { isActiveHref };
