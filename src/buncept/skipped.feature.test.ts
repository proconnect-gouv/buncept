import { expect, test } from "bun:test";

//

test("steps after a failed step are skipped", async () => {
  // A failing Scenario can't pass here, so it runs in its own `bun test`
  const run = Bun.spawn(
    [
      process.execPath,
      "test",
      `${import.meta.dir}/fixtures/skipped.fixture.ts`,
    ],
    { stderr: "pipe" },
  );
  const output = await new Response(run.stderr).text();
  expect(await run.exited).toBe(1);
  expect(output).toContain(`skipped: step "I am on page "/"" failed`);
}, 30_000);

test("a step waiting longer than bun's default timeout still reports the page", async () => {
  const run = Bun.spawn(
    [process.execPath, "test", `${import.meta.dir}/fixtures/report.fixture.ts`],
    { stderr: "pipe" },
  );
  const output = await new Response(run.stderr).text();
  expect(await run.exited).toBe(1);
  expect(output).toContain(`"Continuer" after 5500ms`);
  expect(output).toContain(`  button "Continue"\n`);
}, 30_000);
