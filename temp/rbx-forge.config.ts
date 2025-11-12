import { defineConfig } from "rbx-forge";
import { fileURLToPath } from "node:url";

const rbxtscEntrypoint = fileURLToPath(
	new URL("./node_modules/roblox-ts/out/CLI/cli.js", import.meta.url),
);

export default defineConfig({
	projectType: "rbxts",
	rbxts: {
		// Call the compiler directly through Node so we don't rely on generated shell shims
		command: process.execPath,
		args: [rbxtscEntrypoint],
		watchOnOpen: true,
	},
	typegen: {},
	syncback: {
		runOnStart: true,
	},
});
