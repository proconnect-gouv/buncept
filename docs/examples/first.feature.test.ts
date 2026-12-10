import { afterAll, beforeAll } from "bun:test";
import { Scenario } from "buncept";
import { start_app, stop_app } from "./app";

beforeAll(start_app);
afterAll(stop_app);

Scenario("a visitor fills the form and opens a row menu", ({ I }) => {
  I.amOnPage("/");
  I.seeTitleEquals("Fixture");
  I.fillField("Email", "jean@bon.fr");
  I.within({ row: "Richard" }, () => {
    I.click("Menu");
    I.see("done");
  });
  I.dontSee("Marie");
  I.click("👥 2 membres");
  I.see("Marie");
});
