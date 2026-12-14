// CodeceptJS locators — https://codecept.io/locators/
// A string is matched the way a user reads the page; objects are strict.
export type Locator =
  string | { css: string } | { role: string; name?: string } | { row: string };

// The locators that name an exact set of elements, so they can be counted
export type StrictLocator = Exclude<Locator, string> | `~${string}`;

export type Kind = "click" | "field" | "text";

export type Action = "click" | "select_field";

export type ActOutcome =
  | "element not found"
  | "element not visible or not enabled"
  | "ok"
  | "page still loading"
  | `element covered by ${string}`;

export type Page = {
  accept_popups: () => void;
  act: (action: Action, scopes: Locator[], locator: Locator) => ActOutcome;
  check: (scopes: Locator[], field: Locator) => "element not found" | "ok";
  checked: (scopes: Locator[], field: Locator) => boolean | undefined;
  count_visible: (scopes: Locator[], locator: StrictLocator) => number;
  field_value: (scopes: Locator[], field: Locator) => string | undefined;
  focused: (scopes: Locator[], locator: Locator) => true | string | null;
  loaded: () => boolean;
  outline: () => string[];
  see: (scopes: Locator[], text: string) => boolean;
  see_element: (scopes: Locator[], locator: Locator) => boolean;
  title: () => string;
  url: () => string;
};
