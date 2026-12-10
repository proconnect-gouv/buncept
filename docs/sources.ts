import { readFileSync } from "node:fs";

const read = (path: string) =>
  readFileSync(`${import.meta.dir}/${path}`, "utf8").trimEnd();

export const read_example = (name: string) => read(`examples/${name}`);

export const read_report = (name: string) => {
  const words = new Map(
    Array.from(
      read("../src/scenario/index.ts").matchAll(/(\w+): step\(\s*"([^"]+)"/g),
      ([, step, said]) => [step, said],
    ),
  );
  const json = (args: string) => {
    const values: unknown[] = Function(`return [${args}]`)();
    return values.map((arg) => JSON.stringify(arg)).join(", ");
  };
  return read_example(name)
    .split("\n")
    .flatMap((line) => {
      const scenario = line.match(/^Scenario\("(.+)", \(\{ I \}\) => \{$/);
      if (scenario)
        return [{ depth: 0, kind: "scenario", label: scenario[1] ?? "" }];
      const call = line.match(/^( *)I\.(\w+)\((.*?)(?:, \(\) => \{|\);)$/);
      if (!call) {
        if (line.includes("I.")) throw new Error(`unread step: ${line}`);
        return [];
      }
      const [, indent = "", step = "", args = ""] = call;
      const depth = indent.length / 2;
      if (step === "within")
        return [{ depth, kind: "group", label: `within ${json(args)}` }];
      const said = words.get(step);
      if (!said) throw new Error(`no words for I.${step}`);
      return [{ depth, kind: "test", label: `I ${said} ${json(args)}` }];
    });
};
