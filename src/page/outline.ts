import { accessible_name, ROLE_SELECTORS } from "./find";
import { normalize } from "./normalize";

const OUTLINE_CAP = 40;

// What a user can see and use, one `role "name"` line per element, so a
// failed step shows which locators the page would have matched.
export function outline() {
  const roles = Object.entries(ROLE_SELECTORS).filter(
    ([role]) => role !== "row",
  );
  const selector = ["[role]", ...roles.map(([, selector]) => selector)].join(
    ", ",
  );
  const lines = Array.from(document.body.querySelectorAll(selector))
    .filter(
      (element) =>
        (element as HTMLElement).offsetWidth > 0 ||
        (element as HTMLElement).offsetHeight > 0,
    )
    .map((element) => {
      const role =
        element.getAttribute("role") ??
        roles.find(([, selector]) => element.matches(selector))?.[0];
      const placeholder = normalize(element.getAttribute("placeholder"));
      return `${role} ${JSON.stringify(accessible_name(element).slice(0, 80))}${placeholder ? ` placeholder ${JSON.stringify(placeholder)}` : ""}`;
    });
  return lines.length > OUTLINE_CAP
    ? [
        ...lines.slice(0, OUTLINE_CAP),
        `… ${lines.length - OUTLINE_CAP} more`,
      ]
    : lines;
}
