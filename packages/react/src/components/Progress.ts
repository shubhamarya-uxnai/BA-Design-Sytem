import React from "react";
import { useProgressBar } from "react-aria";
import { bool } from "../contract.ts";
import type {
  ProgressBarProps,
  ProgressPieProps,
  ProgressDonutProps,
  LoaderProps,
  SegmentedChildProps,
  StepperChildProps,
  SegmentedProgressProps,
  StepperProps,
  MaterialIconSet,
} from "../types.ts";
import { Icon } from "./Icon.ts";

const h = React.createElement;

const STATUS_FILL_COLORS: Record<string, string> = {
  "Not Started": "var(--va-semantic-color-tokens-border-subtle, #b7aa9d)",
  "In Progress": "var(--va-semantic-color-tokens-status-info-fill, #6f2ee1)",
  Error: "var(--va-semantic-color-tokens-status-error-fill, #bc0016)",
  Warning: "var(--va-semantic-color-tokens-status-warning-fill, #a53800)",
  Success: "var(--va-semantic-color-tokens-status-success-fill, #006c2c)",
};

const PIE_TRACK_COLORS: Record<string, string> = {
  Error: "var(--va-semantic-color-tokens-status-error-surface, #fff8f8)",
  Warning: "var(--va-semantic-color-tokens-status-warning-surface, #fff8f0)",
  Success: "var(--va-semantic-color-tokens-status-success-surface, #f0fdf4)",
  "In Progress":
    "var(--va-semantic-color-tokens-background-neutral-default, #fbf9f7)",
  "Not Started":
    "var(--va-semantic-color-tokens-background-neutral-default, #fbf9f7)",
};

const DONUT_TRACK_COLORS: Record<string, string> = {
  Error: "var(--va-semantic-color-tokens-status-error-surface, #fff8f8)",
  Warning: "var(--va-semantic-color-tokens-status-warning-surface, #fff8f0)",
  Success: "var(--va-semantic-color-tokens-status-success-surface, #f0fdf4)",
  "In Progress": "#e8e2dc",
  "Not Started": "#e8e2dc",
};

function renderStatusIcon(
  type: string,
  iconSet: MaterialIconSet | undefined,
  variant: "bar" | "circular" | "segmented" | "stepper"
) {
  const isStep = variant === "segmented" || variant === "stepper";
  const prefix =
    variant === "segmented"
      ? "figma-segmented-child__badge"
      : variant === "stepper"
        ? "figma-stepper-child__badge"
        : "figma-progress-status-icon";

  if (type === "Error") {
    return h(
      "span",
      { className: `${prefix} figma-progress-status-icon--error` },
      h(Icon, { name: isStep ? "error" : "error_outline", iconSet })
    );
  }
  if (type === "Warning") {
    return h(
      "span",
      { className: `${prefix} figma-progress-status-icon--warning` },
      h(Icon, { name: isStep ? "warning" : "warning_amber", iconSet })
    );
  }
  if (variant === "bar" && type === "Success") {
    return h(
      "span",
      { className: `${prefix} figma-progress-status-icon--success` },
      h(Icon, { name: "check_circle", iconSet })
    );
  }
  return null;
}

function resolveShowIcon(
  iconProp: SegmentedChildProps["Icon"],
  iconAlias: SegmentedChildProps["icon"]
): boolean {
  if (iconProp !== undefined) return bool(iconProp);
  if (typeof iconAlias === "boolean" || typeof iconAlias === "string") {
    return bool(iconAlias);
  }
  if (iconAlias !== undefined) return Boolean(iconAlias);
  return true;
}

export function ProgressBar(props: ProgressBarProps) {
  const Type = props.Type ?? props.type ?? "Not Started";
  const showLegend =
    props.Legend !== undefined
      ? bool(props.Legend)
      : props.legend !== undefined
        ? bool(props.legend)
        : true;
  const standardValues: Record<string, number> = {
    "Not Started": 0,
    "In Progress": 30,
    Error: 30,
    Warning: 30,
    Success: 100,
  };
  const val =
    props.value !== undefined ? Number(props.value) : (standardValues[Type] ?? 0);
  const pct = Type === "Not Started" ? 0 : Type === "Success" ? 100 : val;
  const fillWidth =
    Type === "Not Started" ? "8px" : `${Math.min(100, Math.max(0, val))}%`;

  const { progressBarProps } = useProgressBar({
    value: val,
    minValue: 0,
    maxValue: 100,
    "aria-label": props["aria-label"] ?? Type,
  });

  return h(
    "div",
    {
      ...progressBarProps,
      className: "figma-progress-bar " + (props.className || ""),
      "data-type": Type,
      style: props.style,
    },
    h(
      "div",
      { className: "figma-progress-bar__track-container" },
      h(
        "div",
        { className: "figma-progress-bar__track" },
        h("div", {
          className: "figma-progress-bar__fill",
          style: { width: fillWidth },
        })
      )
    ),
    showLegend &&
      h(
        "div",
        { className: "figma-progress-bar__legend" },
        h("span", null, `${pct}%`),
        renderStatusIcon(Type, props.iconSet, "bar")
      )
  );
}

export function ProgressPie(props: ProgressPieProps) {
  const Type = props.Type ?? props.type ?? "Not Started";
  const showLegend =
    props.Legend !== undefined
      ? bool(props.Legend)
      : props.legend !== undefined
        ? bool(props.legend)
        : true;
  const standardValues: Record<string, number> = {
    "Not Started": 0,
    "In Progress": 32,
    Error: 32,
    Warning: 32,
    Success: 100,
  };
  const val =
    props.value !== undefined ? Number(props.value) : (standardValues[Type] ?? 0);
  const pct = Type === "Not Started" ? 0 : Type === "Success" ? 100 : val;
  const fillColor =
    STATUS_FILL_COLORS[Type] || STATUS_FILL_COLORS["In Progress"];
  const trackColor =
    PIE_TRACK_COLORS[Type] || PIE_TRACK_COLORS["In Progress"];
  const degrees = pct * 3.6;
  const conic =
    Type === "Success"
      ? fillColor
      : Type === "Not Started"
        ? trackColor
        : `conic-gradient(from -90deg, ${fillColor} 0deg ${degrees}deg, ${trackColor} ${degrees}deg 360deg)`;

  const { progressBarProps } = useProgressBar({
    value: val,
    minValue: 0,
    maxValue: 100,
    "aria-label": props["aria-label"] ?? Type,
  });

  return h(
    "div",
    {
      ...progressBarProps,
      className: "figma-progress-pie " + (props.className || ""),
      "data-type": Type,
      style: props.style,
    },
    h("div", {
      className: "figma-progress-pie__visual",
      style: {
        background: conic,
        border:
          "0.4px solid var(--va-semantic-color-tokens-border-subtle, #b7aa9d)",
      },
    }),
    showLegend &&
      h(
        "div",
        { className: "figma-progress-pie__legend" },
        renderStatusIcon(Type, props.iconSet, "circular"),
        h("span", null, `${pct}%`)
      )
  );
}

export function ProgressDonut(props: ProgressDonutProps) {
  const Type = props.Type ?? props.type ?? "Not Started";
  const showLegend =
    props.Legend !== undefined
      ? bool(props.Legend)
      : props.legend !== undefined
        ? bool(props.legend)
        : true;
  const standardValues: Record<string, number> = {
    "Not Started": 0,
    "In Progress": 32,
    Error: 32,
    Warning: 32,
    Success: 100,
  };
  const val =
    props.value !== undefined ? Number(props.value) : (standardValues[Type] ?? 0);
  const pct = Type === "Not Started" ? 0 : Type === "Success" ? 100 : val;
  const r = 19;
  const circumference = 2 * Math.PI * r;
  const offset = circumference * (1 - pct / 100);
  const fillColor =
    Type === "Not Started"
      ? "transparent"
      : STATUS_FILL_COLORS[Type] || STATUS_FILL_COLORS["In Progress"];

  const { progressBarProps } = useProgressBar({
    value: val,
    minValue: 0,
    maxValue: 100,
    "aria-label": props["aria-label"] ?? Type,
  });

  return h(
    "div",
    {
      ...progressBarProps,
      className: "figma-progress-donut " + (props.className || ""),
      "data-type": Type,
      style: props.style,
    },
    h(
      "svg",
      { className: "figma-progress-donut__svg", viewBox: "0 0 48 48" },
      h("circle", {
        cx: 24,
        cy: 24,
        r,
        fill: "none",
        stroke: DONUT_TRACK_COLORS[Type] || "#e8e2dc",
        strokeWidth: 4.5,
      }),
      pct > 0 &&
        h("circle", {
          cx: 24,
          cy: 24,
          r,
          fill: "none",
          stroke: fillColor,
          strokeWidth: 4.5,
          strokeDasharray: circumference,
          strokeDashoffset: offset,
          strokeLinecap: "round",
        })
    ),
    showLegend &&
      h(
        "div",
        { className: "figma-progress-donut__center" },
        renderStatusIcon(Type, props.iconSet, "circular"),
        h("span", null, `${pct}%`)
      )
  );
}

export function Loader(props: LoaderProps) {
  const Type = props.Type ?? props.type ?? "Circular";
  if (Type === "Circular") {
    return h(
      "div",
      {
        className: "figma-loader figma-loader--circular " + (props.className || ""),
        style: props.style,
        role: "status",
        "aria-label": "Loading",
      },
      h(
        "svg",
        { className: "figma-loader__spinner", viewBox: "0 0 48 48" },
        h("circle", {
          cx: 24,
          cy: 24,
          r: 19,
          fill: "none",
          stroke: "var(--va-semantic-color-tokens-border-subtle, #e8e2dc)",
          strokeWidth: 4,
        }),
        h("circle", {
          cx: 24,
          cy: 24,
          r: 19,
          fill: "none",
          stroke: "var(--va-semantic-color-tokens-border-primary, #3b672d)",
          strokeWidth: 4,
          strokeDasharray: "119.38",
          strokeDashoffset: "80",
          strokeLinecap: "round",
        })
      )
    );
  }
  if (Type === "Bar") {
    return h(
      "div",
      {
        className: "figma-loader figma-loader--bar " + (props.className || ""),
        style: props.style,
        role: "status",
        "aria-label": "Loading",
      },
      h("div", { className: "figma-loader__bar-indicator" })
    );
  }
  return h("div", {
    className: "figma-loader figma-loader--skeleton " + (props.className || ""),
    style: props.style,
    role: "status",
    "aria-label": "Loading content",
  });
}

export const Loaders = Loader;

export function SegmentedChild(props: SegmentedChildProps) {
  const Type = props.Type ?? props.type ?? "Default";
  const showDesc =
    props.Description !== undefined
      ? bool(props.Description)
      : props.description !== undefined
        ? bool(props.description)
        : true;
  const showIcon = resolveShowIcon(props.Icon, props.icon);
  const title = props.title ?? "Title";
  const body = props.body ?? "Body";
  const iconNode =
    props.iconNode ??
    (props.icon && typeof props.icon === "object" ? props.icon : null);

  return h(
    "div",
    {
      className: "figma-segmented-child " + (props.className || ""),
      "data-type": Type,
      "data-description": showDesc,
      style: props.style,
      onClick: props.onClick,
    },
    h(
      "div",
      { className: "figma-segmented-child__header" },
      showIcon &&
        h(
          "div",
          { className: "figma-segmented-child__icon-wrapper" },
          iconNode ||
            h(Icon, { name: "home", side: "leading", iconSet: props.iconSet }),
          renderStatusIcon(Type, props.iconSet, "segmented")
        ),
      h(
        "div",
        { className: "figma-segmented-child__details" },
        h("p", { className: "figma-segmented-child__title" }, title),
        showDesc && h("p", { className: "figma-segmented-child__body" }, body)
      )
    ),
    h("div", { className: "figma-segmented-child__progress" })
  );
}

export function StepperChild(props: StepperChildProps) {
  const Type = props.Type ?? props.type ?? "Default";
  const showDesc =
    props.Description !== undefined
      ? bool(props.Description)
      : props.description !== undefined
        ? bool(props.description)
        : true;
  const showIcon = resolveShowIcon(props.Icon, props.icon);
  const title = props.title ?? "Title";
  const body = props.body ?? "Body";
  const slotVisible =
    props.slotVisible !== undefined
      ? bool(props.slotVisible)
      : !!props.children;
  const iconNode =
    props.iconNode ??
    (props.icon && typeof props.icon === "object" ? props.icon : null);

  return h(
    "div",
    {
      className: "figma-stepper-child " + (props.className || ""),
      "data-type": Type,
      "data-description": showDesc,
      style: props.style,
      onClick: props.onClick,
    },
    h("div", { className: "figma-stepper-child__track" }),
    h(
      "div",
      { className: "figma-stepper-child__content" },
      h(
        "div",
        { className: "figma-stepper-child__header" },
        showIcon &&
          h(
            "div",
            { className: "figma-stepper-child__icon-wrapper" },
            iconNode ||
              h(Icon, { name: "home", side: "leading", iconSet: props.iconSet }),
            renderStatusIcon(Type, props.iconSet, "stepper")
          ),
        h(
          "div",
          { className: "figma-stepper-child__details" },
          h("p", { className: "figma-stepper-child__title" }, title),
          showDesc && h("p", { className: "figma-stepper-child__body" }, body)
        )
      ),
      slotVisible &&
        props.children &&
        h("div", { className: "figma-stepper-child__slot" }, props.children)
    )
  );
}

export function SegmentedProgress(props: SegmentedProgressProps) {
  return h(
    "div",
    {
      className: "figma-segmented-progress " + (props.className || ""),
      role: "group",
      style: props.style,
    },
    props.children
  );
}

export function Stepper(props: StepperProps) {
  return h(
    "div",
    {
      className: "figma-stepper " + (props.className || ""),
      role: "list",
      style: props.style,
    },
    props.children
  );
}
