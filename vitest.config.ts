import { AgentPlugin } from "@vitest-agent/plugin";
import type { TestProjectInlineConfiguration } from "vitest/config";
import { configDefaults, defineConfig } from "vitest/config";

/**
 * One Vitest project per plugin package that has tests. A new test file is
 * collected only when it matches a project's `include`.
 */
function pluginProject(name: string, dir: string): TestProjectInlineConfiguration {
	return {
		extends: true,
		test: {
			name,
			environment: "node",
			include: [`${dir}/__test__/**/*.{test,spec}.{ts,tsx,js,jsx}`],
			exclude: [...configDefaults.exclude, `${dir}/__test__/{fixtures,snapshots,utils}/**`],
		},
	};
}

const projects = [
	pluginProject("@plugin-bot/claude-code-plugin", "plugins/plugin-bot/claude-code"),
	pluginProject("@plugin-bot/copilot-plugin", "plugins/plugin-bot/copilot"),
];

export default defineConfig({
	plugins: [
		AgentPlugin({
			console: {
				human: "stream",
				agent: "agent",
			},
			coverageTargets: {
				lines: 70,
				functions: 70,
				statements: 70,
				branches: 65,
			},
		}),
	],
	test: {
		projects,
		tags: [...AgentPlugin.TAGS],
		pool: "forks",
		globalSetup: ["vitest.setup.ts"],
		coverage: {
			provider: "v8",
			exclude: [],
		},
	},
});
