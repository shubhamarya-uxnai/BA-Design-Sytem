import React from "react";
import type { UpdatesDialogProps } from "../types.ts";
import { IconButton } from "./Button.ts";
import { Dialog } from "./Dialog.ts";

const h = React.createElement;

export function UpdatesDialog(props: UpdatesDialogProps) {
  return h(
    Dialog,
    {
      isOpen: props.isOpen,
      onOpenChange: props.onOpenChange,
      "aria-label": `${props.projectName} updates`,
      overlayClassName: "ba-updates-overlay",
      className: "ba-updates-page",
    },
    h(
      "div",
      { className: "ba-updates__head" },
      h(
        "div",
        null,
        h("p", { className: "ba-updates__eyebrow" }, "Release changelog"),
        h(
          "h2",
          { className: "ba-updates__heading" },
          `${props.projectName} — Updates`
        )
      ),
      h(IconButton, {
        Type: "Ghost",
        Size: "Small",
        icon: "close",
        "aria-label": "Close updates",
        title: "Close updates",
        onClick: () => props.onOpenChange(false),
      })
    ),
    h(
      "ol",
      { className: "ba-updates__list" },
      props.releases.map((rel) =>
        h(
          "li",
          { key: rel.version, className: "ba-updates__item" },
          h(
            "div",
            { className: "ba-updates__item-head" },
            h("span", { className: "ba-updates__version" }, rel.version),
            h("strong", { className: "ba-updates__title" }, rel.title)
          ),
          h("p", { className: "ba-updates__notes" }, rel.notes)
        )
      )
    ),
    props.repoUrl &&
      h(
        "div",
        { className: "ba-updates__footer" },
        h(
          "a",
          {
            className: "ba-updates__repo-link",
            href: `${props.repoUrl}/releases`,
            target: "_blank",
            rel: "noopener noreferrer",
          },
          "View all releases on GitHub ↗"
        )
      )
  );
}
