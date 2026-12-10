import { afterAll, beforeAll } from "bun:test";
import { Scenario } from "buncept";
import { start_app, stop_app } from "./app";

beforeAll(start_app);
afterAll(stop_app);

Scenario("locators name what a user sees", ({ I }) => {
  I.amOnPage("/");
  I.fillField("Filtrer…", "is:pending");
  I.seeElement("~Open Richard");
  I.seeElement({ role: "button", name: "Copier" });
  I.seeElement({ css: "details > summary" });
  I.click({ role: "link", name: "Open Richard" });
  I.seeInCurrentUrl("#richard");
});
