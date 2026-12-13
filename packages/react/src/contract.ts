import contract from "../../../dist/figma-contract.json" with { type: "json" };
import type { FigmaBoolean } from "./types.ts";

export { contract };

export type VariantEntry = {
  id: string;
  name: string;
  properties: Record<string, string>;
  width?: number;
  height?: number;
  focusRing?: boolean;
};

export function bool(v: FigmaBoolean | string | boolean | undefined): boolean {
  return v === true || v === "True" || v === "true";
}

export function resolveButton(props: {
  Type?: string;
  Size?: string;
  Enabled?: FigmaBoolean;
  Pressed?: FigmaBoolean;
  Hover?: FigmaBoolean;
} = {}): VariantEntry | undefined {
  const Enabled = props.Enabled === undefined ? true : bool(props.Enabled);
  const Pressed = Enabled && bool(props.Pressed);
  const Hover = Enabled && (Pressed || bool(props.Hover));
  const properties: Record<string, string> = {
    Type: props.Type || "Primary",
    Size: props.Size || "Large",
    Enabled: String(Enabled),
    Pressed: String(Pressed),
    Hover: String(Hover),
  };
  return (contract.button.variants as VariantEntry[]).find((v) =>
    Object.entries(v.properties).every(
      ([k, val]) => val.toLowerCase() === String(properties[k]).toLowerCase()
    )
  );
}

export function resolveIconButton(props: {
  Type?: string;
  Size?: string;
  Enabled?: FigmaBoolean;
  Pressed?: FigmaBoolean;
  Hover?: FigmaBoolean;
} = {}): VariantEntry | undefined {
  const Enabled = props.Enabled === undefined ? true : bool(props.Enabled);
  const Pressed = Enabled && bool(props.Pressed);
  const Hover = Enabled && (Pressed || bool(props.Hover));
  const properties: Record<string, string> = {
    Type: props.Type || "Primary",
    Size: props.Size || "Large",
    Inverse: "False",
    Enabled: String(Enabled),
    Pressed: String(Pressed),
    Hover: String(Hover),
  };
  return (contract.iconButton.variants as VariantEntry[]).find((v) =>
    Object.entries(v.properties).every(
      ([k, val]) => val.toLowerCase() === String(properties[k]).toLowerCase()
    )
  );
}

export function resolveInput(props: {
  Active?: FigmaBoolean;
  Error?: FigmaBoolean;
  Typed?: FigmaBoolean;
  Typing?: FigmaBoolean;
  Hover?: FigmaBoolean;
} = {}): VariantEntry | undefined {
  const Active = props.Active === undefined ? true : bool(props.Active);
  const Error = Active && bool(props.Error);
  const Typed = Active && !Error && bool(props.Typed);
  const Typing = Active && !Error && (Typed || bool(props.Typing));
  const Hover = Active && !Error && bool(props.Hover);
  const properties: Record<string, boolean> = {
    Active,
    Error,
    Typed,
    Typing,
    Hover,
  };
  return (contract.input.variants as VariantEntry[]).find((v) =>
    Object.entries(v.properties).every(([k, val]) => bool(val) === properties[k])
  );
}
