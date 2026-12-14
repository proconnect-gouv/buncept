import { afterAll } from "bun:test";
import { Scenario, config } from "../index";

// Run by skipped.feature.test.ts: this Scenario must fail. Its wait outlasts
// bun's default 5s test timeout, and the failure must still report the page.
config.timeout = 5_500;
const server = Bun.serve({
  fetch: () =>
    new Response("<title>Report</title><button>Continue</button>", {
      headers: { "content-type": "text/html; charset=utf-8" },
    }),
  port: 0,
});
config.url = server.url.href;
afterAll(() => server.stop(true));

Scenario("a failed step reports the page", ({ I }) => {
  I.amOnPage("/");
  I.click("Continuer");
});
