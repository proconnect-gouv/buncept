import type { Locator } from "buncept";

export const locators = [
  [
    "Email",
    "For a field: its label, placeholder, `aria-label`, `name` or `title`.",
  ],
  [
    "Menu",
    "For a click: the text of a link or button, then an `aria-label`, a `title`, a label, or any visible text.",
  ],
  [
    "~Open Richard",
    "The element whose `aria-label` is exactly `Open Richard`.",
  ],
  [
    { role: "button", name: "Copier" },
    "An element with that role, explicit or implicit, and accessible name.",
  ],
  [{ css: "details > summary" }, "The element a CSS selector matches."],
  [
    { row: "Richard" },
    "The table row containing that text, handy with `I.within`.",
  ],
] as const satisfies readonly (readonly [Locator, string])[];
