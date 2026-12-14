import React, { useState } from "react";
import type { HeaderLink, HeaderProps } from "../types.ts";
import { IconButton } from "./Button.ts";
import { Dialog } from "./Dialog.ts";

const h = React.createElement;

function BrandMark() {
  return h(
    "svg",
    {
      className: "ba-header__mark",
      width: 36,
      height: 36,
      viewBox: "0 0 36 36",
      fill: "none",
      "aria-hidden": true,
    },
    h("rect", { width: 36, height: 36, rx: 18, fill: "#F8F2EA" }),
    h("rect", {
      x: 0.25,
      y: 0.25,
      width: 35.5,
      height: 35.5,
      rx: 17.75,
      stroke: "#700025",
      strokeOpacity: 0.2,
      strokeWidth: 0.5,
    }),
    h("path", {
      d: "M17.0261 24.3275C16.4996 24.3275 15.9934 24.287 15.5074 24.206C15.0214 24.125 14.5624 24.0238 14.1304 23.9023C13.6984 23.7673 13.3001 23.612 12.9356 23.4365C12.5846 23.261 12.2809 23.0788 12.0244 22.8897L11.9434 19.8522L12.2066 19.8118C12.4226 20.3923 12.6926 20.9322 13.0166 21.4317C13.3541 21.9312 13.7456 22.3633 14.1911 22.7278C14.6366 23.0923 15.1361 23.3825 15.6896 23.5985C16.2566 23.801 16.8776 23.9023 17.5526 23.9023C17.9036 23.9023 18.2411 23.8482 18.5651 23.7402C18.8891 23.6322 19.1726 23.4702 19.4156 23.2542C19.6721 23.0382 19.8746 22.775 20.0231 22.4645C20.1716 22.1405 20.2459 21.7692 20.2459 21.3507C20.2459 20.8512 20.0974 20.4193 19.8004 20.0548C19.5169 19.6768 19.1591 19.346 18.7271 19.0625C18.3086 18.779 17.8496 18.536 17.3501 18.3335C16.8641 18.131 16.4186 17.9487 16.0136 17.7867C15.4871 17.5707 14.9944 17.3547 14.5354 17.1387C14.0764 16.9227 13.6714 16.673 13.3204 16.3895C12.9694 16.106 12.6926 15.7617 12.4901 15.3567C12.2876 14.9517 12.1864 14.459 12.1864 13.8785C12.1864 13.244 12.3079 12.677 12.5509 12.1775C12.7939 11.678 13.1381 11.2527 13.5836 10.9017C14.0426 10.5507 14.5894 10.2807 15.2239 10.0917C15.8719 9.90275 16.5941 9.80825 17.3906 9.80825C18.1466 9.80825 18.8486 9.8825 19.4966 10.031C20.1581 10.1795 20.7521 10.3887 21.2786 10.6587L21.3596 13.2912L21.1369 13.3722C20.7184 12.3192 20.1041 11.5227 19.2941 10.9827C18.4976 10.4292 17.6066 10.1525 16.6211 10.1525C16.2161 10.1525 15.8381 10.2132 15.4871 10.3347C15.1361 10.4427 14.8256 10.6115 14.5556 10.841C14.2991 11.057 14.0966 11.3202 13.9481 11.6307C13.7996 11.9412 13.7254 12.299 13.7254 12.704C13.7254 13.1495 13.8401 13.541 14.0696 13.8785C14.2991 14.2025 14.5894 14.486 14.9404 14.729C15.3049 14.972 15.7031 15.188 16.1351 15.377C16.5671 15.5525 16.9856 15.7212 17.3906 15.8833C17.9036 16.0857 18.4301 16.3017 18.9701 16.5312C19.5101 16.7472 19.9961 17.0172 20.4281 17.3412C20.8601 17.6517 21.2111 18.023 21.4811 18.455C21.7646 18.887 21.9064 19.4067 21.9064 20.0142C21.9064 20.7027 21.7579 21.317 21.4609 21.857C21.1774 22.397 20.7994 22.8493 20.3269 23.2138C19.8679 23.5783 19.3481 23.855 18.7676 24.044C18.1871 24.233 17.6066 24.3275 17.0261 24.3275ZM24.736 24.2668C24.412 24.2668 24.1285 24.1453 23.8855 23.9023C23.656 23.6593 23.5412 23.369 23.5412 23.0315C23.5412 22.694 23.656 22.4105 23.8855 22.181C24.1285 21.938 24.412 21.8165 24.736 21.8165C25.06 21.8165 25.3367 21.938 25.5662 22.181C25.7957 22.4105 25.9105 22.694 25.9105 23.0315C25.9105 23.369 25.7957 23.6593 25.5662 23.9023C25.3367 24.1453 25.06 24.2668 24.736 24.2668Z",
      fill: "#700025",
    }),
    h("path", { d: "M11.1667 26.5H27V28.5H8L11.1667 26.5Z", fill: "#244B3D" })
  );
}

function renderLink(
  link: HeaderLink,
  className: string,
  afterClick?: () => void
) {
  const key = (link.href ?? "") + link.label;
  if (link.onClick && !link.href) {
    return h(
      "button",
      {
        key,
        type: "button",
        className: className + " ba-header__link--button",
        onClick: () => {
          link.onClick?.();
          afterClick?.();
        },
      },
      link.label
    );
  }
  return h(
    "a",
    {
      key,
      className,
      href: link.href ?? "#",
      target: link.external ? "_blank" : undefined,
      rel: link.external ? "noopener noreferrer" : undefined,
      onClick: () => {
        link.onClick?.();
        afterClick?.();
      },
    },
    link.label
  );
}

export function Header(props: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = props.links ?? [];
  const subtitle = props.subtitle ?? "-by Shubham Arya";
  const isDark = props.theme === "dark";
  const themeLabel = isDark ? "Switch to light mode" : "Switch to dark mode";

  return h(
    React.Fragment,
    null,
    h(
      "header",
      { className: "ba-header " + (props.className || "") },
      h(
        "a",
        { className: "ba-header__brand", href: props.href ?? "#top" },
        h(BrandMark),
        h(
          "span",
          { className: "ba-header__titles" },
          h("span", { className: "ba-header__title" }, props.title),
          subtitle && h("span", { className: "ba-header__subtitle" }, subtitle)
        )
      ),
      h(
        "div",
        { className: "ba-header__actions" },
        links.length > 0 &&
          h(
            "nav",
            { className: "ba-header__links", "aria-label": "Primary" },
            links.map((link) => renderLink(link, "ba-header__link"))
          ),
        props.onThemeToggle &&
          h(IconButton, {
            Type: "Ghost",
            Size: "Small",
            icon: isDark ? "light_mode" : "dark_mode",
            "aria-label": themeLabel,
            title: themeLabel,
            className: "ba-header__theme-toggle",
            onClick: props.onThemeToggle,
          }),
        links.length > 0 &&
          h(IconButton, {
            Type: "Ghost",
            Size: "Small",
            icon: "menu",
            "aria-label": "Open navigation menu",
            title: "Open navigation menu",
            className: "ba-header__menu-btn",
            onClick: () => setMenuOpen(true),
          })
      )
    ),
    links.length > 0 &&
      h(
        Dialog,
        {
          isOpen: menuOpen,
          onOpenChange: setMenuOpen,
          "aria-label": "Navigation menu",
          overlayClassName: "ba-header-drawer-overlay",
          className: "ba-header-drawer",
        },
        h(
          "div",
          { className: "ba-header-drawer__head" },
          h(
            "div",
            { className: "ba-header-drawer__brand" },
            h(BrandMark),
            h("span", { className: "ba-header-drawer__title" }, props.title)
          ),
          h(IconButton, {
            Type: "Ghost",
            Size: "Small",
            icon: "close",
            "aria-label": "Close navigation menu",
            title: "Close navigation menu",
            onClick: () => setMenuOpen(false),
          })
        ),
        h(
          "nav",
          {
            className: "ba-header-drawer__nav",
            "aria-label": "Mobile navigation",
          },
          links.map((link) =>
            renderLink(link, "ba-header-drawer__link", () => setMenuOpen(false))
          )
        )
      )
  );
}
