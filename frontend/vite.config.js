import { defineConfig } from "vite";

import path from "node:path"

export default defineConfig({
	resolve: {
		alias: {
			"pages": path.resolve("./pages"),
			"shared": path.resolve("./shared")
		}
	}
})
