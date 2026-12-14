// Re-export all types
export * from "./types.ts";

// Re-export contract and variant resolvers
export {
  contract,
  bool,
  resolveButton,
  resolveIconButton,
  resolveInput,
} from "./contract.ts";

// Re-export React Aria components
export { Icon } from "./components/Icon.ts";
export { Button, IconButton } from "./components/Button.ts";
export { Chip } from "./components/Chip.ts";
export { Selection } from "./components/Selection.ts";
export { InputField } from "./components/InputField.ts";
export {
  ProgressBar,
  ProgressPie,
  ProgressDonut,
  Loader,
  Loaders,
  SegmentedChild,
  StepperChild,
  SegmentedProgress,
  Stepper,
} from "./components/Progress.ts";
export { Select } from "./components/Select.ts";
export { Dialog } from "./components/Dialog.ts";
export { Header } from "./components/Header.ts";
export { UpdatesDialog } from "./components/UpdatesDialog.ts";

// Keep legacy factory exported for backward compatibility
// @ts-expect-error The checked-in snapshot has no runtime dependency on TypeScript.
export { createFigmaComponents } from "../../../dist/figma-components.mjs";
