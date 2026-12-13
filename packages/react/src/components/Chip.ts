import React from "react";
import { bool } from "../contract.ts";
import type { ChipProps } from "../types.ts";
import { Icon } from "./Icon.ts";

const h = React.createElement;

export function Chip(props: ChipProps) {
  const Type = props.Type ?? "Primary";
  const Style = props.Style ?? "Filled";
  const showIcon = props.Icon === undefined ? true : bool(props.Icon);
  const icon = props.icon;

  return h(
    "span",
    {
      className: "figma-chip " + (props.className || ""),
      "data-type": Type,
      "data-style": Style,
    },
    showIcon &&
      (icon == null
        ? h("span", {
            className: "figma-chip__icon figma-chip__icon--asset",
            "aria-hidden": true,
          })
        : h(
            "span",
            { className: "figma-chip__icon", "aria-hidden": true },
            h(Icon, {
              name: icon,
              side: "leading",
              iconSet: props.iconSet,
              fill: props.iconFill,
              weight: props.iconWeight,
              grade: props.iconGrade,
              opsz: props.iconOpticalSize,
            })
          )),
    h("span", null, props.chip ?? "Chip")
  );
}
