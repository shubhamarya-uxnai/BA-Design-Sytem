import React, { useRef } from "react";
import { useButton, useHover, useFocusRing, mergeProps } from "react-aria";
import { bool, resolveButton, resolveIconButton } from "../contract.ts";
import type { ButtonProps, IconButtonProps } from "../types.ts";
import { Icon } from "./Icon.ts";

const h = React.createElement;

function useButtonInteraction(
  props: ButtonProps | IconButtonProps
) {
  const ref = useRef<HTMLButtonElement>(null);
  const enabled = props.Enabled === undefined ? true : bool(props.Enabled);
  const live = props.interactive !== false;

  const { hoverProps, isHovered } = useHover({ isDisabled: !enabled || !live });
  const { focusProps, isFocusVisible } = useFocusRing();
  const { buttonProps, isPressed } = useButton(
    {
      isDisabled: !enabled,
      type: props.htmlType ?? "button",
      onPress: props.onPress,
      "aria-label": props["aria-label"],
    },
    ref
  );

  const domProps = mergeProps(buttonProps, hoverProps, focusProps, {
    onClick: props.onClick,
    onFocus: props.onFocus,
    onBlur: props.onBlur,
    onKeyDown: props.onKeyDown,
    onKeyUp: props.onKeyUp,
    onMouseEnter: props.onMouseEnter,
    onMouseLeave: props.onMouseLeave,
    onMouseDown: props.onMouseDown,
    onMouseUp: props.onMouseUp,
  });

  return {
    ref,
    enabled,
    live,
    isHovered,
    isPressed,
    isFocusVisible,
    domProps,
  };
}

export function Button(props: ButtonProps) {
  const {
    ref,
    enabled,
    live,
    isHovered,
    isPressed,
    isFocusVisible,
    domProps,
  } = useButtonInteraction(props);

  const variant = resolveButton({
    ...props,
    Hover: live ? isHovered || bool(props.Hover) : props.Hover,
    Pressed: live ? isPressed || bool(props.Pressed) : props.Pressed,
  });
  if (!variant) {
    throw Error("Button properties do not identify a Figma variant");
  }

  const leading =
    props["Leading Icon"] === undefined ? true : bool(props["Leading Icon"]);
  const trailing =
    props["Tailing Icon"] === undefined ? true : bool(props["Tailing Icon"]);
  const label = props.Button ?? props.children ?? "Button";

  return h(
    "button",
    {
      ...domProps,
      ref,
      id: props.id,
      className: "figma-button " + (props.className || ""),
      disabled: !enabled,
      title: props.title,
      "data-figma-variant": variant.id,
      "data-figma-hover": bool(variant.properties.Hover),
      "data-figma-pressed": bool(variant.properties.Pressed),
      "data-hovered": (live && isHovered) || undefined,
      "data-pressed": (live && isPressed) || undefined,
      "data-disabled": !enabled || undefined,
      "data-focus-visible": (live && isFocusVisible) || undefined,
      "data-default-label": label === "Button",
      "data-focus-ring": bool(props["Focus Ring"]) || (live && isFocusVisible),
    },
    leading &&
      h(Icon, {
        name: props["leading-icon"] ?? "download",
        side: "leading",
        iconSet: props.iconSet,
        fill: props.iconFill,
        weight: props.iconWeight,
        grade: props.iconGrade,
        opsz: props.iconOpticalSize,
      }),
    h("span", { className: "figma-label" }, label),
    trailing &&
      h(Icon, {
        name: props["tailing-icon"] ?? "business",
        side: "trailing",
        iconSet: props.iconSet,
        fill: props.iconFill,
        weight: props.iconWeight,
        grade: props.iconGrade,
        opsz: props.iconOpticalSize,
      }),
    bool(variant.properties.Hover) &&
      h("span", { className: "figma-overlay", "data-layer": "hover-pressed" }),
    h("span", { className: "figma-focus" })
  );
}

export function IconButton(props: IconButtonProps) {
  const {
    ref,
    enabled,
    live,
    isHovered,
    isPressed,
    isFocusVisible,
    domProps,
  } = useButtonInteraction(props);

  const variant = resolveIconButton({
    ...props,
    Hover: live ? isHovered || bool(props.Hover) : props.Hover,
    Pressed: live ? isPressed || bool(props.Pressed) : props.Pressed,
  });
  if (!variant) {
    throw Error("Icon Button properties do not identify a Figma variant");
  }

  const icon = props.icon ?? "brightness_medium";
  const showIcon = props.Icon === undefined ? true : bool(props.Icon);
  const actionName =
    typeof icon === "string" ? icon.replaceAll("_", " ") : "Icon action";

  return h(
    "button",
    {
      ...domProps,
      ref,
      id: props.id,
      className: "figma-icon-button " + (props.className || ""),
      disabled: !enabled,
      title: props.title,
      "data-figma-variant": variant.id,
      "data-figma-hover": bool(variant.properties.Hover),
      "data-figma-pressed": bool(variant.properties.Pressed),
      "data-hovered": (live && isHovered) || undefined,
      "data-pressed": (live && isPressed) || undefined,
      "data-disabled": !enabled || undefined,
      "data-focus-visible": (live && isFocusVisible) || undefined,
      "data-focus-ring": bool(props.Focus) || (live && isFocusVisible),
      "aria-label": props["aria-label"] ?? actionName,
    },
    showIcon &&
      (icon === "brightness_medium"
        ? h("span", {
            className: "figma-icon figma-icon-button__default-icon",
            "aria-hidden": true,
          })
        : h(Icon, {
            name: icon,
            side: "leading",
            iconSet: props.iconSet,
            fill: props.iconFill,
            weight: props.iconWeight,
            grade: props.iconGrade,
            opsz: props.iconOpticalSize,
          })),
    bool(variant.properties.Hover) &&
      h("span", { className: "figma-overlay", "data-layer": "hover-pressed" }),
    h("span", { className: "figma-focus" })
  );
}
