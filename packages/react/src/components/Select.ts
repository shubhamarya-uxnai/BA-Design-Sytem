import React from "react";
import {
  Select as AriaSelect,
  Label,
  Button,
  SelectValue,
  Popover,
  ListBox,
  ListBoxItem,
} from "react-aria-components";
import type { SelectProps } from "../types.ts";

const h = React.createElement;

export function Select(props: SelectProps) {
  return h(
    AriaSelect,
    {
      id: props.id,
      className: "ba-select " + (props.className || ""),
      selectedKey: props.value,
      defaultSelectedKey: props.defaultValue,
      onSelectionChange: (key) => {
        if (key != null) props.onChange?.(String(key));
      },
      isDisabled: props.disabled,
      placeholder: props.placeholder,
      "aria-label": props.label ? undefined : props["aria-label"],
    },
    props.label && h(Label, { className: "ba-select__label" }, props.label),
    h(
      Button,
      { className: "ba-select__trigger" },
      h(SelectValue, { className: "ba-select__value" }),
      h("span", { className: "ba-select__chevron", "aria-hidden": true }, "▾")
    ),
    h(
      Popover,
      { className: "ba-select__popover" },
      h(
        ListBox,
        { className: "ba-select__listbox" },
        props.options.map((opt) =>
          h(
            ListBoxItem,
            {
              key: opt.value,
              id: opt.value,
              textValue: opt.label,
              isDisabled: opt.disabled,
              className: "ba-select__option",
            },
            opt.label
          )
        )
      )
    )
  );
}
