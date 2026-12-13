import React from "react";
import type { IconProps } from "../types.ts";

const h = React.createElement;

export function Icon({
  name,
  side,
  iconSet = "symbols",
  fill,
  weight,
  grade,
  opsz,
  iconFill,
  iconWeight,
  iconGrade,
  iconOpticalSize,
}: IconProps) {
  const fontClass =
    iconSet === "classic" ? "material-icons" : "material-symbols-rounded";
  const resolvedFill = fill ?? iconFill ?? 0;
  const resolvedWeight = weight ?? iconWeight ?? 400;
  const resolvedGrade = grade ?? iconGrade ?? 0;
  const resolvedOpsz = opsz ?? iconOpticalSize ?? 24;
  const style =
    iconSet === "classic"
      ? undefined
      : {
          fontVariationSettings: `'FILL' ${resolvedFill}, 'wght' ${resolvedWeight}, 'GRAD' ${resolvedGrade}, 'opsz' ${resolvedOpsz}`,
        };

  return h(
    "span",
    {
      className: side ? `figma-icon figma-icon--${side}` : "figma-icon",
      "aria-hidden": true,
    },
    typeof name === "string" ? h("span", { className: fontClass, style }, name) : name
  );
}
