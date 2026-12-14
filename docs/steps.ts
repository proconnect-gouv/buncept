import type { Actor } from "buncept";

export const steps = {
  amAcceptingPopups: [
    "act",
    "",
    "Answer yes to every `confirm()` from now on.",
  ],
  amOnPage: ["act", "path", "Open `path`, resolved against `config.url`."],
  checkOption: [
    "act",
    "field",
    "Check a checkbox or radio button until it stays checked.",
  ],
  click: [
    "act",
    "locator",
    "Click an element, then wait for the page to settle.",
  ],
  dontSee: ["check", "text", "`text` is not visible."],
  dontSeeElement: ["check", "locator", "The element is not visible."],
  fillField: ["act", "field, value", "Type `value` into a field."],
  pressKey: ["act", "key", 'Press a key, such as `"Tab"` or `"Enter"`.'],
  pressKeyUntilFocused: [
    "act",
    "key, locator",
    "Press `key` until the element has focus.",
  ],
  see: ["check", "text", "`text` is visible."],
  seeElement: ["check", "locator", "The element is visible."],
  seeFocused: ["check", "locator", "The element has keyboard focus."],
  seeInCurrentUrl: ["check", "part", "The URL contains `part`."],
  seeNumberOfVisibleElements: [
    "check",
    "locator, count",
    "Exactly `count` elements match `locator` and are visible.",
  ],
  seeTitleEquals: ["check", "title", "The page title is exactly `title`."],
  wait: ["act", "seconds", "Pause for `seconds`."],
  within: [
    "scope",
    "locator, () => { … }",
    "Run the inner steps inside the element.",
  ],
} as const satisfies Record<
  keyof Actor,
  readonly ["act" | "check" | "scope", string, string]
>;
