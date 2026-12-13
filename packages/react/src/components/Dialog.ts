import React from "react";
import {
  ModalOverlay,
  Modal,
  Dialog as AriaDialog,
  Heading,
} from "react-aria-components";
import type { DialogProps } from "../types.ts";

const h = React.createElement;

export function Dialog(props: DialogProps) {
  return h(
    ModalOverlay,
    {
      isOpen: props.isOpen,
      onOpenChange: props.onOpenChange,
      isDismissable: props.isDismissable ?? true,
      className: "ba-modal-overlay " + (props.overlayClassName || ""),
    },
    h(
      Modal,
      { className: "ba-modal " + (props.className || "") },
      h(
        AriaDialog,
        {
          className: "ba-dialog",
          "aria-label": props.title ? undefined : props["aria-label"],
        },
        props.title &&
          h(
            "div",
            { className: "ba-dialog__header" },
            h(
              Heading,
              { slot: "title", className: "ba-dialog__title" },
              props.title
            )
          ),
        h("div", { className: "ba-dialog__body" }, props.children)
      )
    )
  );
}
