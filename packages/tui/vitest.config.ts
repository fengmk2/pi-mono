import { defineConfig } from "@voidzero-dev/vite-plus";

export default defineConfig({
	test: {
		include: ["test/wrap-ansi.test.ts"],
	},
});
