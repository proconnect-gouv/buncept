import { locators } from "./locators";
import { read_example, read_report } from "./sources" with { type: "macro" };
import { steps } from "./steps";

const element = (id: string) => {
  const found = document.getElementById(id);
  if (!found) throw new Error(`docs/index.html has no #${id}`);
  return found;
};

const create = (tag: string, ...children: (Node | string)[]) => {
  const created = document.createElement(tag);
  created.append(...children);
  return created;
};

const prose = (text: string) =>
  text.split("`").map((part, at) => (at % 2 ? create("code", part) : part));

const highlight = (source: string) => {
  const parts: (Node | string)[] = [];
  let at = 0;
  for (const token of source.matchAll(
    /("(?:[^"\\]|\\.)*")|\b(import|from)\b|\bI\.\w+/g,
  )) {
    const span = create("span", token[0]);
    span.className = token[1] ? "string" : token[2] ? "keyword" : "step";
    parts.push(source.slice(at, token.index), span);
    at = token.index + token[0].length;
  }
  return [...parts, source.slice(at)];
};

element("first_example").append(
  ...highlight(read_example("first.feature.test.ts")),
);
element("locators_example").append(
  ...highlight(read_example("locators.feature.test.ts")),
);
element("first_report").append(
  ...read_report("first.feature.test.ts").map(({ depth, kind, label }) => {
    const item = create("li", label);
    item.className = kind;
    item.style.setProperty("--depth", String(depth));
    return item;
  }),
);

for (const [name, [group, args, does]] of Object.entries(steps))
  element(`${group}_steps`).append(
    create(
      "div",
      create("dt", create("code", `I.${name}(${args})`)),
      create("dd", ...prose(does)),
    ),
  );

element("locators_table").append(
  ...locators.map(([locator, finds]) =>
    create(
      "tr",
      create(
        "td",
        create(
          "code",
          typeof locator === "string"
            ? JSON.stringify(locator)
            : `{ ${Object.entries(locator)
                .map(([key, value]) => `${key}: ${JSON.stringify(value)}`)
                .join(", ")} }`,
        ),
      ),
      create("td", ...prose(finds)),
    ),
  ),
);

const copy_status = element("copy_status");
for (const code of document.querySelectorAll("figure pre code")) {
  const button = create("button", "Copy");
  button.setAttribute("type", "button");
  button.addEventListener("click", () =>
    navigator.clipboard.writeText(code.textContent ?? "").then(
      () => (button.textContent = copy_status.textContent = "Copied"),
      () => (button.textContent = copy_status.textContent = "Copy failed"),
    ),
  );
  code.closest("figure")?.querySelector("figcaption")?.append(button);
}
