// Simple Vitest configuration for a Node + TypeScript project.
// Note: avoid importing from 'vitest/config' here to prevent loading ESM-only
// dependencies (vite) via require when Vitest starts in CommonJS contexts.
import path from 'path'

const root = process.cwd()

// Project aliases (adjust or extend to match tsconfig paths if you add them).
// These map common logical import prefixes to physical folders under `src/`.
const aliases = [
	{ find: '@', replacement: path.resolve(root, 'src') },
	{ find: '@application', replacement: path.resolve(root, 'src/application') },
	{ find: '@domain', replacement: path.resolve(root, 'src/domain') },
	{ find: '@infrastructure', replacement: path.resolve(root, 'src/infrastructure') },
	{ find: '@shared', replacement: path.resolve(root, 'src/shared') },
	{ find: '@config', replacement: path.resolve(root, 'config') },
]

const config = {
	resolve: {
		alias: aliases,
	},
	test: {
		environment: 'node',
		include: ['tests/**/*.spec.{ts,tsx,js}'],
		passWithNoTests: false,
		reporters: 'default',
		coverage: {
			provider: 'v8',
			reporter: ['text', 'lcov'],
		},
	},
}

export default config
