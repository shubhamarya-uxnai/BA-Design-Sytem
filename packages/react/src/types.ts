import type React from "react";
import type { ComponentProps, ReactNode } from "react";
import type { PressEvent } from "react-aria";

export type ButtonType = "Primary" | "Default" | "Ghost";
export type ButtonSize = "Large" | "Small";
export type FigmaBoolean = boolean | "True" | "False" | "true" | "false";
export type MaterialIconSet = "symbols" | "classic";
export type MaterialIconProps = {
  iconSet?: MaterialIconSet;
  iconFill?: 0 | 1;
  iconWeight?: number;
  iconGrade?: number;
  iconOpticalSize?: number;
};

export type IconProps = {
  name?: ReactNode;
  side?: "leading" | "trailing";
  fill?: 0 | 1;
  weight?: number;
  grade?: number;
  opsz?: number;
} & MaterialIconProps;

export type ButtonProps = Omit<ComponentProps<"button">, "disabled"> &
  MaterialIconProps & {
    Type?: ButtonType;
    Hover?: FigmaBoolean;
    Enabled?: FigmaBoolean;
    Pressed?: FigmaBoolean;
    Size?: ButtonSize;
    Button?: string;
    "Leading Icon"?: FigmaBoolean;
    "Tailing Icon"?: FigmaBoolean;
    "leading-icon"?: ReactNode;
    "tailing-icon"?: ReactNode;
    "Focus Ring"?: FigmaBoolean;
    interactive?: boolean;
    htmlType?: "button" | "submit" | "reset";
    onPress?: (e: PressEvent) => void;
    children?: ReactNode;
  };

export type IconButtonProps = Omit<ComponentProps<"button">, "disabled"> &
  MaterialIconProps & {
    Type?: ButtonType;
    Hover?: FigmaBoolean;
    Inverse?: "False" | false;
    Enabled?: FigmaBoolean;
    Pressed?: FigmaBoolean;
    Size?: ButtonSize;
    Icon?: FigmaBoolean;
    Focus?: FigmaBoolean;
    icon?: ReactNode;
    interactive?: boolean;
    htmlType?: "button" | "submit" | "reset";
    onPress?: (e: PressEvent) => void;
  };

export type ChipProps = MaterialIconProps & {
  Type?: "Primary" | "Success" | "Error";
  Style?: "Filled" | "Ghost";
  Icon?: FigmaBoolean;
  chip?: string;
  icon?: ReactNode;
  className?: string;
};

export type SelectionProps = Omit<
  ComponentProps<"input">,
  "type" | "checked" | "disabled" | "size"
> & {
  Type?: "Checkbox" | "Radio" | "Toggle";
  Checked?: FigmaBoolean;
  Active?: FigmaBoolean;
  Hover?: FigmaBoolean;
  Focus?: FigmaBoolean;
  label?: string;
  showLabel?: boolean;
  onCheckedChange?: (checked: boolean) => void;
};

export type InputFieldProps = Omit<
  ComponentProps<"input">,
  "value" | "defaultValue"
> &
  MaterialIconProps & {
    Active?: FigmaBoolean;
    Error?: FigmaBoolean;
    Typed?: FigmaBoolean;
    Typing?: FigmaBoolean;
    Hover?: FigmaBoolean;
    Label?: FigmaBoolean;
    label?: string;
    input?: string;
    Button?: FigmaBoolean;
    "Leading Icon"?: FigmaBoolean;
    "Tailing Icon"?: FigmaBoolean;
    "leading-icon"?: ReactNode;
    "tailing-icon"?: ReactNode;
    "Focus Ring"?: FigmaBoolean;
    button?: ReactNode;
    value?: string;
    interactive?: boolean;
    description?: ReactNode;
    errorMessage?: ReactNode;
    onValueChange?: (value: string) => void;
  };

export type ProgressType =
  | "Not Started"
  | "In Progress"
  | "Error"
  | "Warning"
  | "Success";

export type ProgressBarProps = MaterialIconProps & {
  Type?: ProgressType;
  type?: ProgressType;
  value?: number;
  Legend?: FigmaBoolean;
  legend?: boolean;
  className?: string;
  style?: React.CSSProperties;
  "aria-label"?: string;
};

export type ProgressPieProps = MaterialIconProps & {
  Type?: ProgressType;
  type?: ProgressType;
  value?: number;
  Legend?: FigmaBoolean;
  legend?: boolean;
  className?: string;
  style?: React.CSSProperties;
  "aria-label"?: string;
};

export type ProgressDonutProps = MaterialIconProps & {
  Type?: ProgressType;
  type?: ProgressType;
  value?: number;
  Legend?: FigmaBoolean;
  legend?: boolean;
  className?: string;
  style?: React.CSSProperties;
  "aria-label"?: string;
};

export type LoaderType = "Circular" | "Bar" | "Skeleton";

export type LoaderProps = {
  Type?: LoaderType;
  type?: LoaderType;
  className?: string;
  style?: React.CSSProperties;
};

export type StepStatusType =
  | "Default"
  | "In Progress"
  | "Completed"
  | "Error"
  | "Warning";

export type SegmentedChildProps = MaterialIconProps & {
  Type?: StepStatusType;
  type?: StepStatusType;
  Description?: FigmaBoolean;
  description?: boolean;
  Icon?: FigmaBoolean;
  icon?: ReactNode;
  iconNode?: ReactNode;
  title?: string;
  body?: string;
  className?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
};

export type StepperChildProps = MaterialIconProps & {
  Type?: StepStatusType;
  type?: StepStatusType;
  Description?: FigmaBoolean;
  description?: boolean;
  Icon?: FigmaBoolean;
  icon?: ReactNode;
  iconNode?: ReactNode;
  title?: string;
  body?: string;
  slotVisible?: FigmaBoolean;
  children?: ReactNode;
  className?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
};

export type SegmentedProgressProps = {
  children?: ReactNode;
  className?: string;
  style?: React.CSSProperties;
};

export type StepperProps = {
  children?: ReactNode;
  className?: string;
  style?: React.CSSProperties;
};

export type SelectOption = {
  value: string;
  label: string;
  disabled?: boolean;
};

export type SelectProps = {
  id?: string;
  label?: string;
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  placeholder?: string;
  className?: string;
  "aria-label"?: string;
};

export type DialogProps = {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  title?: ReactNode;
  children?: ReactNode;
  className?: string;
  overlayClassName?: string;
  isDismissable?: boolean;
  "aria-label"?: string;
};

export type HeaderLink = {
  label: string;
  href?: string;
  external?: boolean;
  onClick?: () => void;
};

export type HeaderProps = {
  title: string;
  subtitle?: string;
  href?: string;
  links?: HeaderLink[];
  theme?: "light" | "dark";
  onThemeToggle?: () => void;
  className?: string;
};

export type ReleaseEntry = {
  version: string;
  title: string;
  notes: string;
};

export type UpdatesDialogProps = {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  projectName: string;
  repoUrl?: string;
  releases: ReleaseEntry[];
};
