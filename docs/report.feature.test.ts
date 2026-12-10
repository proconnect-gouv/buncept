import { expect, test } from "bun:test";
import { tmpdir } from "node:os";
import { read_report } from "./sources";

test("the guide's report matches what bun test names", async () => {
  const junit = Bun.file(`${tmpdir()}/${crypto.randomUUID()}.xml`);
  const run = Bun.spawn(
    [
      process.execPath,
      "test",
      `${import.meta.dir}/examples/first.feature.test.ts`,
      "--reporter=junit",
      `--reporter-outfile=${junit.name}`,
    ],
    { stderr: "ignore" },
  );
  expect(await run.exited).toBe(0);
  const names = Array.from(
    (await junit.text()).matchAll(/<test(?:suite|case) name="([^"]*)"/g),
    ([, name = ""]) =>
      name
        .replaceAll("&quot;", '"')
        .replaceAll("&apos;", "'")
        .replaceAll("&lt;", "<")
        .replaceAll("&gt;", ">")
        .replaceAll("&amp;", "&"),
  );
  await junit.delete();
  expect(names.slice(1)).toEqual(
    read_report("first.feature.test.ts").map(({ label }) => label),
  );
}, 30_000);
