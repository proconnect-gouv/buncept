import { afterAll, beforeAll } from "bun:test";
import { Scenario, config } from "buncept";
import index from "./index.html";

let server: ReturnType<typeof Bun.serve>;

beforeAll(() => {
  server = Bun.serve({ port: 0, routes: { "/": index } });
  config.url = `http://localhost:${server.port}`;
});
afterAll(() => server.stop(true));

Scenario(
  "the guide shows its examples, report, steps and locators",
  ({ I }) => {
    I.amOnPage("/");
    I.see("beforeAll(start_app);");
    I.see('I fill field "Email", "jean@bon.fr"');
    I.see('within {"row":"Richard"}');
    I.within({ css: "#act_steps" }, () => {
      I.see("I.pressKeyUntilFocused(key, locator)");
    });
    I.within({ css: "#scope_steps" }, () => {
      I.see("I.within(locator, () => { … })");
    });
    I.within({ css: "#locators_table" }, () => {
      I.see('{ role: "button", name: "Copier" }');
    });
    I.seeElement({ role: "button", name: "Copy" });
  },
);
