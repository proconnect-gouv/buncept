import type { Kind, Locator, StrictLocator } from "../protocol";
import { normalize } from "./normalize";

// The roles `{ role }` locators know without an explicit `role` attribute
export const ROLE_SELECTORS: Record<string, string> = {
  button: "button, input[type=button], input[type=submit]",
  checkbox: "input[type=checkbox]",
  combobox: "select",
  dialog: "dialog",
  heading: "h1, h2, h3, h4, h5, h6",
  link: "a[href]",
  radio: "input[type=radio]",
  row: "tr",
  textbox: "input:not([type]), input[type=text], input[type=email], textarea",
};

export const accessible_name = (element: Element) =>
  [
    element.getAttribute("aria-label"),
    Array.from((element as HTMLInputElement).labels ?? [])
      .map((label) => label.textContent)
      .join(" "),
    element.textContent,
    element.getAttribute("title"),
    (element as HTMLInputElement).value,
  ]
    .map(normalize)
    .find(Boolean) ?? "";

export const visible = (element: Element) =>
  (element as HTMLElement).offsetWidth > 0 ||
  (element as HTMLElement).offsetHeight > 0;

// Every element a strict locator names, in document order
export function strict_matches(root: Element, locator: StrictLocator) {
  const all = (selector: string) => Array.from(root.querySelectorAll(selector));
  if (typeof locator === "string") {
    const label = normalize(locator.slice(1));
    return all("[aria-label]").filter(
      (element) => normalize(element.getAttribute("aria-label")) === label,
    );
  }
  if ("css" in locator) return all(locator.css);
  if ("role" in locator) {
    const selector = [`[role="${locator.role}"]`, ROLE_SELECTORS[locator.role]]
      .filter(Boolean)
      .join(", ");
    return all(selector).filter(
      (element) =>
        locator.name === undefined ||
        accessible_name(element) === normalize(locator.name),
    );
  }
  const row = normalize(locator.row);
  return all("tr").filter((tr) => normalize(tr.textContent).includes(row));
}

// Resolves a locator inside the `scopes` chain, the way CodeceptJS does for
// click and fillField, plus a last-resort click on any visible text.
// `kind: "text"` with a null locator returns the innermost scope itself.
export function find(
  kind: Kind,
  locator: Locator | null,
  scopes: Locator[],
  start: Element = document.body,
): Element | null {
  const all = (root: Element, selector: string) =>
    Array.from(root.querySelectorAll(selector));
  const innermost = (elements: Element[]) =>
    elements.find(
      (element) =>
        !elements.some((other) => other !== element && element.contains(other)),
    ) ?? null;

  const resolve = (
    root: Element,
    kind: Kind,
    locator: Locator,
  ): Element | null => {
    // CodeceptJS "~label": the element whose aria-label is exactly label
    if (typeof locator !== "string" || locator.startsWith("~"))
      return strict_matches(root, locator as StrictLocator)[0] ?? null;
    const text = normalize(locator);
    if (kind === "field") {
      const fields = all(root, "input, textarea, select");
      const by = (read: (field: Element) => string | null | undefined) =>
        fields.find((field) => normalize(read(field)) === text);
      return (
        by((field) =>
          Array.from((field as HTMLInputElement).labels ?? [])
            .map((label) => label.textContent)
            .join(" "),
        ) ??
        by((field) => field.getAttribute("placeholder")) ??
        by((field) => field.getAttribute("aria-label")) ??
        by((field) => field.getAttribute("name")) ??
        by((field) => field.getAttribute("title")) ??
        null
      );
    }
    if (kind === "click") {
      const clickables = all(
        root,
        "a, button, [role=button], [role=link], input[type=submit], input[type=button]",
      ).filter(visible);
      const label = (element: Element) =>
        normalize(element.textContent) ||
        normalize((element as HTMLInputElement).value);
      return (
        clickables.find((element) => label(element) === text) ??
        clickables.find((element) => label(element).includes(text)) ??
        all(root, "[aria-label]").find(
          (element) => normalize(element.getAttribute("aria-label")) === text,
        ) ??
        all(root, "[title]").find(
          (element) => normalize(element.getAttribute("title")) === text,
        ) ??
        all(root, "label").find((element) =>
          normalize(element.textContent).includes(text),
        ) ??
        innermost(
          all(root, "*").filter(
            (element) =>
              visible(element) && normalize(element.textContent).includes(text),
          ),
        )
      );
    }
    // A scope: an aria-label, else the innermost element showing the text
    return (
      all(root, "[aria-label]").find((element) =>
        normalize(element.getAttribute("aria-label")).includes(text),
      ) ??
      innermost(
        all(root, "*").filter(
          (element) =>
            visible(element) && normalize(element.textContent).includes(text),
        ),
      )
    );
  };

  let root: Element | null = start;
  for (const scope of scopes) {
    root = resolve(root, "text", scope);
    if (!root) return null;
  }
  return locator === null ? root : resolve(root, kind, locator);
}
