---
name: buncept
description: Use when writing or debugging browser tests with buncept (`Scenario` and `I` imported from "buncept").
---

# buncept

buncept puts the CodeceptJS `Scenario` and `I` API on `bun test` and Bun.WebView. Write steps as in CodeceptJS, then apply the differences below.

## 1. Point buncept at the app

Set `config.url` (the base for `I.amOnPage`) in a `beforeAll`, and `config.timeout` (ms each step retries, default `10_000`) only when the app is slower. `config` is the whole configuration: a plain object exported by "buncept".

Done when every test file sets `config.url` before its first `Scenario` runs.

## 2. Write the scenario as a synchronous list of steps

```ts
import { beforeAll } from "bun:test";
import { Scenario, config } from "buncept";

beforeAll(() => {
  config.url = "http://localhost:3000";
});

Scenario("a user signs in", ({ I }) => {
  I.amOnPage("/");
  I.fillField("Email", "jean@bon.fr");
  I.click("Continue");
  I.see("Welcome");
});
```

Each step registers one bun `test`, and bun runs them later in order. So the body and every `within` callback stay synchronous: no `async`, no `await`, no reading page state between steps. Each `Scenario` opens its own Chrome, so a scenario that needs a signed-in user signs in itself.

Take step names only from the `Actor` returned by `create_actor` in `node_modules/buncept/src/scenario/index.ts`. A CodeceptJS step missing there does not exist in buncept.

Done when the body has no `await` and every step it calls appears in that file.

## 3. Run and read the first failure

Run `bun test <file>`. Read only the first failing step: every step after it fails as `skipped: step "…" failed`.

Its error ends with the page as the step left it: a `Page:` line, one `role "name"` line per visible element, then a `Screenshot:` path. Take the new locator from those `role "name"` lines: a string with the name, or `{ role, name }` with both. Open the screenshot when the element is listed yet the step still fails, to see what covers or hides it.

Done when `bun test` passes, or the first failure matches a cause under "Failures" below.

## Locators

`string | { css } | { role, name? } | { row }`

- A string matches the way a user reads the page: label, placeholder, button or link text. A `~` prefix matches an exact `aria-label`.
- `{ role, name }` matches the accessible name exactly: `{ role: "button", name: "Copi" }` misses "Copier".
- `{ row: "Richard" }` is the table row containing that text, as a `within` scope.

## Failures

- `element covered by <…>`: another element is painted over the target, so a user's click would miss it too. Fix the page or click what is on top.
- `"…" is not checked` after `checkOption`: the page dropped the click; the option stays unchecked.
