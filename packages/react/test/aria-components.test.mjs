import test from "node:test";
import assert from "node:assert/strict";
import React from "react";
import { renderToString } from "react-dom/server";
import {
  Button,
  IconButton,
  Chip,
  Selection,
  InputField,
  ProgressBar,
  ProgressPie,
  ProgressDonut,
  Select,
  Dialog,
  Header,
  UpdatesDialog,
} from "../src/index.ts";

test("Button renders Figma variant attributes and React Aria button semantics", () => {
  const html = renderToString(
    React.createElement(Button, {
      Type: "Primary",
      Size: "Large",
      Button: "Save changes",
      Enabled: true,
    })
  );
  assert.ok(html.includes("figma-button"));
  assert.ok(html.includes('type="button"'));
  assert.ok(html.includes("data-figma-variant="));
  assert.ok(html.includes("Save changes"));
  assert.ok(!html.includes("disabled"));

  const disabledHtml = renderToString(
    React.createElement(Button, {
      Type: "Ghost",
      Size: "Small",
      Enabled: false,
      "Focus Ring": true,
    })
  );
  assert.ok(disabledHtml.includes("disabled"));
  assert.ok(disabledHtml.includes('data-disabled="true"'));
  assert.ok(disabledHtml.includes('data-focus-ring="true"'));
});

test("IconButton renders aria-label fallback and default icon mask", () => {
  const html = renderToString(
    React.createElement(IconButton, {
      Type: "Default",
      Size: "Small",
      icon: "brightness_medium",
    })
  );
  assert.ok(html.includes("figma-icon-button"));
  assert.ok(html.includes('aria-label="brightness medium"'));
  assert.ok(html.includes("figma-icon-button__default-icon"));
});

test("Selection renders Checkbox, Radio, and Toggle with ARIA roles and labels", () => {
  const checkbox = renderToString(
    React.createElement(Selection, {
      Type: "Checkbox",
      label: "Accept terms",
      Checked: true,
    })
  );
  assert.ok(checkbox.includes('type="checkbox"'));
  assert.ok(checkbox.includes('data-type="Checkbox"'));
  assert.ok(checkbox.includes('data-checked="true"'));
  assert.ok(checkbox.includes("Accept terms"));

  const toggle = renderToString(
    React.createElement(Selection, {
      Type: "Toggle",
      label: "Dark mode",
      Checked: true,
    })
  );
  assert.ok(toggle.includes('role="switch"'));
  assert.ok(toggle.includes('data-type="Toggle"'));
  assert.ok(toggle.includes('data-checked="true"'));

  const radio = renderToString(
    React.createElement(Selection, {
      Type: "Radio",
      name: "theme",
      label: "Light",
      Checked: false,
      Active: false,
    })
  );
  assert.ok(radio.includes('type="radio"'));
  assert.ok(radio.includes('data-type="Radio"'));
  assert.ok(radio.includes("disabled"));
});

test("InputField associates label, aria-invalid, disabled, and action button slot", () => {
  const html = renderToString(
    React.createElement(InputField, {
      id: "email-field",
      label: "Email address",
      input: "name@example.com",
      Error: true,
      errorMessage: "Enter a valid email",
      Button: true,
      button: React.createElement(Button, { Size: "Small", Button: "Verify" }),
    })
  );
  assert.ok(html.includes('for="email-field"'));
  assert.ok(html.includes('id="email-field"'));
  assert.ok(html.includes('aria-invalid="true"'));
  assert.ok(html.includes("Enter a valid email"));
  assert.ok(html.includes("figma-input--with-button"));
  assert.ok(html.includes("figma-input__action"));
  assert.ok(html.includes("Verify"));

  const disabledHtml = renderToString(
    React.createElement(InputField, {
      Active: false,
      Label: false,
      "aria-label": "Search",
    })
  );
  assert.ok(disabledHtml.includes('aria-label="Search"'));
  assert.ok(disabledHtml.includes("disabled"));
});

test("Progress components include React Aria progressbar semantics", () => {
  const bar = renderToString(
    React.createElement(ProgressBar, {
      Type: "In Progress",
      value: 60,
      "aria-label": "Upload progress",
    })
  );
  assert.ok(bar.includes('role="progressbar"'));
  assert.ok(bar.includes('aria-valuenow="60"'));
  assert.ok(bar.includes('aria-valuemin="0"'));
  assert.ok(bar.includes('aria-valuemax="100"'));
  assert.ok(bar.includes('aria-label="Upload progress"'));

  const pie = renderToString(
    React.createElement(ProgressPie, { Type: "Success", value: 100 })
  );
  assert.ok(pie.includes('role="progressbar"'));
  assert.ok(pie.includes('aria-valuenow="100"'));

  const donut = renderToString(
    React.createElement(ProgressDonut, { Type: "Warning", value: 32 })
  );
  assert.ok(donut.includes('role="progressbar"'));
  assert.ok(donut.includes('aria-valuenow="32"'));
});

test("Chip renders type, style, and label", () => {
  const html = renderToString(
    React.createElement(Chip, { Type: "Success", Style: "Ghost", chip: "Ready" })
  );
  assert.ok(html.includes('data-type="Success"'));
  assert.ok(html.includes('data-style="Ghost"'));
  assert.ok(html.includes("Ready"));
});

test("Select renders accessible label, trigger button, and placeholder/value", () => {
  const html = renderToString(
    React.createElement(Select, {
      label: "Color space",
      value: "oklch",
      options: [
        { value: "oklch", label: "OKLCH" },
        { value: "srgb", label: "sRGB" },
      ],
    })
  );
  assert.ok(html.includes("ba-select"));
  assert.ok(html.includes("Color space"));
  assert.ok(html.includes("ba-select__trigger"));
  assert.ok(html.includes("OKLCH"));
});

test("Dialog returns a valid React element and renders nothing in SSR portal when closed or unmounted", () => {
  const closed = renderToString(
    React.createElement(
      Dialog,
      { isOpen: false, onOpenChange: () => {}, title: "Export" },
      "Modal body"
    )
  );
  assert.equal(closed, "");

  const openEl = React.createElement(
    Dialog,
    { isOpen: true, onOpenChange: () => {}, title: "Export" },
    "Modal body"
  );
  assert.equal(openEl.type, Dialog);
  assert.equal(openEl.props.isOpen, true);
  assert.equal(openEl.props.title, "Export");
});

test("Header renders S. mark, title, subtitle, links, and theme toggle", () => {
  const html = renderToString(
    React.createElement(Header, {
      title: "BA Design System",
      links: [
        { label: "Components", href: "#components" },
        { label: "Portfolio ↗", href: "https://bunnyarya.framer.website/", external: true },
      ],
      theme: "light",
      onThemeToggle: () => {},
    })
  );
  assert.ok(html.includes("ba-header"));
  assert.ok(html.includes("BA Design System"));
  assert.ok(html.includes("-by Shubham Arya"));
  assert.ok(html.includes("Components"));
  assert.ok(html.includes("Portfolio ↗"));
  assert.ok(html.includes("figma-icon-button"));
  assert.ok(html.includes("ba-header__theme-toggle"));
  assert.ok(html.includes("ba-header__menu-btn"));
  assert.ok(html.includes("dark_mode"));

  const updatesEl = React.createElement(UpdatesDialog, {
    isOpen: true,
    onOpenChange: () => {},
    projectName: "Gradient Studio",
    repoUrl: "https://github.com/shubhamarya-uxnai/Gradient-Creator",
    releases: [{ version: "v1.9.0", title: "React Aria", notes: "Migrated controls." }],
  });
  assert.equal(updatesEl.type, UpdatesDialog);
  assert.equal(updatesEl.props.projectName, "Gradient Studio");
});
