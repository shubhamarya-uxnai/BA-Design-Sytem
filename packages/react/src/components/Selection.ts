import React, { useRef, useState } from "react";
import { useCheckbox, useSwitch, useHover, useFocusRing, mergeProps } from "react-aria";
import { useToggleState } from "react-stately";
import { bool } from "../contract.ts";
import type { SelectionProps } from "../types.ts";

const h = React.createElement;

function useSelectionBase(props: SelectionProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const Active = props.Active === undefined ? true : bool(props.Active);
  const isControlled = props.Checked !== undefined;
  const controlledChecked = isControlled ? bool(props.Checked) : undefined;
  const ariaLabel =
    props.showLabel === false
      ? (props["aria-label"] ?? props.label ?? "Selection")
      : props["aria-label"];

  const { hoverProps, isHovered } = useHover({ isDisabled: !Active });
  const { focusProps, isFocusVisible } = useFocusRing();
  const Hover = Active && (bool(props.Hover) || isHovered);

  return {
    inputRef,
    Active,
    isControlled,
    controlledChecked,
    ariaLabel,
    hoverProps,
    focusProps,
    isFocusVisible,
    Hover,
  };
}

function useToggleSelection(
  props: SelectionProps,
  useHook: typeof useCheckbox | typeof useSwitch
) {
  const base = useSelectionBase(props);
  const state = useToggleState({
    isSelected: base.controlledChecked,
    defaultSelected: false,
    isDisabled: !base.Active,
    onChange: (isSelected) => {
      props.onCheckedChange?.(isSelected);
    },
  });

  const { inputProps } = useHook(
    {
      isDisabled: !base.Active,
      name: props.name,
      value: props.value !== undefined ? String(props.value) : undefined,
      "aria-label": base.ariaLabel,
      children: props.showLabel !== false ? (props.label ?? "Label") : undefined,
    },
    state,
    base.inputRef
  );

  const mergedInputProps = mergeProps(inputProps, base.focusProps, {
    onChange: props.onChange,
    onFocus: props.onFocus,
    onBlur: props.onBlur,
    onKeyDown: props.onKeyDown,
    onKeyUp: props.onKeyUp,
  });

  return {
    ...base,
    Checked: state.isSelected,
    mergedInputProps,
  };
}

function renderSelection(
  props: SelectionProps,
  Type: "Checkbox" | "Radio" | "Toggle",
  Active: boolean,
  Checked: boolean,
  Hover: boolean,
  isFocusVisible: boolean,
  hoverProps: React.LabelHTMLAttributes<HTMLLabelElement>,
  inputRef: React.RefObject<HTMLInputElement | null>,
  mergedInputProps: React.InputHTMLAttributes<HTMLInputElement>
) {
  return h(
    "label",
    {
      ...hoverProps,
      className: "figma-selection " + (props.className || ""),
      "data-type": Type,
      "data-active": Active,
      "data-checked": Checked,
      "data-hover": Hover,
      "data-focus": bool(props.Focus) || isFocusVisible,
      "data-focus-visible": isFocusVisible || undefined,
    },
    h("input", {
      ...mergedInputProps,
      ref: inputRef,
      id: props.id,
      className: "figma-selection__native",
    }),
    h(
      "span",
      { className: "figma-selection__hit", "aria-hidden": true },
      Type === "Toggle"
        ? h("span", { className: "figma-selection__track" })
        : h("span", { className: "figma-selection__control" })
    ),
    props.showLabel !== false &&
      h("span", { className: "figma-selection__label" }, props.label ?? "Label")
  );
}

function CheckboxSelection(props: SelectionProps) {
  const sel = useToggleSelection(props, useCheckbox);
  return renderSelection(
    props,
    "Checkbox",
    sel.Active,
    sel.Checked,
    sel.Hover,
    sel.isFocusVisible,
    sel.hoverProps,
    sel.inputRef,
    sel.mergedInputProps
  );
}

function SwitchSelection(props: SelectionProps) {
  const sel = useToggleSelection(props, useSwitch);
  return renderSelection(
    props,
    "Toggle",
    sel.Active,
    sel.Checked,
    sel.Hover,
    sel.isFocusVisible,
    sel.hoverProps,
    sel.inputRef,
    sel.mergedInputProps
  );
}

function RadioSelection(props: SelectionProps) {
  const base = useSelectionBase(props);
  const [internalChecked, setInternalChecked] = useState(false);
  const Checked = base.isControlled ? Boolean(base.controlledChecked) : internalChecked;

  const mergedInputProps = mergeProps(base.focusProps, {
    type: "radio" as const,
    name: props.name,
    value: props.value,
    checked: Checked,
    disabled: !base.Active,
    "aria-label": base.ariaLabel,
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
      if (!base.isControlled) setInternalChecked(e.target.checked);
      props.onCheckedChange?.(e.target.checked);
      props.onChange?.(e);
    },
    onFocus: props.onFocus,
    onBlur: props.onBlur,
    onKeyDown: props.onKeyDown,
    onKeyUp: props.onKeyUp,
  });

  return renderSelection(
    props,
    "Radio",
    base.Active,
    Checked,
    base.Hover,
    base.isFocusVisible,
    base.hoverProps,
    base.inputRef,
    mergedInputProps
  );
}

export function Selection(props: SelectionProps) {
  const Type = props.Type ?? "Checkbox";
  if (Type === "Toggle") {
    return h(SwitchSelection, props);
  }
  if (Type === "Radio") {
    return h(RadioSelection, props);
  }
  return h(CheckboxSelection, props);
}
