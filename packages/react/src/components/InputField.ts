import React, { useRef, useState } from "react";
import { useTextField, useHover, useFocusRing, mergeProps } from "react-aria";
import { bool, resolveInput } from "../contract.ts";
import type { InputFieldProps } from "../types.ts";
import { Icon } from "./Icon.ts";
import { Button } from "./Button.ts";

const h = React.createElement;

export function InputField(props: InputFieldProps) {
  const ref = useRef<HTMLInputElement>(null);
  const [text, setText] = useState("");
  const [focused, setFocused] = useState(false);

  const active = props.Active === undefined ? true : bool(props.Active);
  const live = props.interactive !== false;
  const isError = bool(props.Error);
  const value = props.value === undefined ? text : props.value;

  const showLabel = props.Label === undefined ? true : bool(props.Label);
  const leading =
    props["Leading Icon"] === undefined ? true : bool(props["Leading Icon"]);
  const trailing =
    props["Tailing Icon"] === undefined ? true : bool(props["Tailing Icon"]);
  const button = bool(props.Button);
  const buttonNode = props.button ?? h(Button, { Size: "Small" });

  const { hoverProps, isHovered } = useHover({ isDisabled: !active || !live });
  const { isFocusVisible, focusProps } = useFocusRing({ isTextInput: true });

  const { labelProps, inputProps, descriptionProps, errorMessageProps } =
    useTextField(
      {
        id: props.id,
        name: props.name,
        type: props.type,
        autoComplete: props.autoComplete,
        autoFocus: props.autoFocus,
        isReadOnly: props.readOnly,
        isRequired: props.required,
        label: showLabel ? (props.label ?? "Label") : undefined,
        "aria-label": showLabel
          ? undefined
          : (props["aria-label"] ?? props.label ?? "Input"),
        placeholder: props.input ?? "Placeholder",
        value,
        isDisabled: !active,
        isInvalid: isError,
        description: props.description,
        errorMessage: props.errorMessage,
        onChange: (nextVal) => {
          if (props.value === undefined) setText(nextVal);
          props.onValueChange?.(nextVal);
        },
        onFocus: (e) => {
          setFocused(true);
          props.onFocus?.(e as unknown as React.FocusEvent<HTMLInputElement>);
        },
        onBlur: (e) => {
          setFocused(false);
          props.onBlur?.(e as unknown as React.FocusEvent<HTMLInputElement>);
        },
      },
      ref
    );

  const variant = resolveInput({
    ...props,
    Hover: live ? isHovered || bool(props.Hover) : props.Hover,
    Typing: live ? focused || !!value || bool(props.Typing) : props.Typing,
    Typed: live ? !!value || bool(props.Typed) : props.Typed,
  });

  const mergedInputProps = mergeProps(inputProps, focusProps, {
    onChange: props.onChange,
    onKeyDown: props.onKeyDown,
    onKeyUp: props.onKeyUp,
  });

  const iconProps = {
    iconSet: props.iconSet,
    fill: props.iconFill,
    weight: props.iconWeight,
    grade: props.iconGrade,
    opsz: props.iconOpticalSize,
  };

  return h(
    "div",
    {
      ...hoverProps,
      className:
        "figma-input " +
        (button ? "figma-input--with-button " : "") +
        (props.className || ""),
      "data-figma-variant": variant?.id,
      "data-focus-ring": bool(props["Focus Ring"]) || (live && isFocusVisible),
      "data-focus-visible": (live && isFocusVisible) || undefined,
    },
    showLabel &&
      h(
        "label",
        { ...labelProps, className: "figma-input__label" },
        props.label ?? "Label"
      ),
    h(
      "div",
      { className: "figma-input__shell" },
      (variant?.focusRing || (live && isFocusVisible)) &&
        h("span", { className: "figma-focus" }),
      bool(variant?.properties.Hover) &&
        h("span", { className: "figma-overlay" }),
      h(
        "div",
        { className: "figma-input__control" },
        leading &&
          h(Icon, {
            name: props["leading-icon"] ?? "supervised_user_circle",
            side: "leading",
            ...iconProps,
          }),
        h("input", {
          ...mergedInputProps,
          ref,
          className: "figma-input__input",
        }),
        trailing &&
          h(Icon, {
            name: props["tailing-icon"] ?? "date_range",
            side: "trailing",
            ...iconProps,
          })
      ),
      button && h("div", { className: "figma-input__action" }, buttonNode)
    ),
    props.description &&
      h(
        "p",
        { ...descriptionProps, className: "figma-input__description" },
        props.description
      ),
    props.errorMessage &&
      isError &&
      h(
        "p",
        { ...errorMessageProps, className: "figma-input__error" },
        props.errorMessage
      )
  );
}
