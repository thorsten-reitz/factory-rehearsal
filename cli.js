// Runs src/commands/<name>.js. A new command is a new file, nothing is registered here.
import { existsSync } from "node:fs";
import { UsageError } from "./src/args.js";

const [name, ...args] = process.argv.slice(2);
const file = new URL("./src/commands/" + name + ".js", import.meta.url);
if (!/^[a-z]+(-[a-z]+)*$/.test(name ?? "") || !existsSync(file)) {
  console.error("Usage: node cli.js <command> [arguments]");
  process.exitCode = 2;
} else {
  const { run, usage } = await import(file.href);
  try {
    console.log(run(args));
  } catch (error) {
    if (!(error instanceof UsageError)) throw error;
    console.error("Usage: node cli.js " + usage);
    process.exitCode = 2;
  }
}
