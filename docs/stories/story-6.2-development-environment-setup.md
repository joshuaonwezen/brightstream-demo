---
id: story-6.2
epic: 6
title: Development Environment Setup
status: draft
priority: high
points: 2
assignee: ''
tags: [development, tooling, scripts, dx]
created: 2025-12-11
---

# Story 6.2: Development Environment Setup

## User Story

As a **developer**,
I want **clear setup instructions and development scripts**,
So that **I can quickly start contributing to the project**.

## Requirements Covered

- **NFR5**: Clean architecture, maintainable code
- **NFR7**: TypeScript strict mode
- **ADR**: Development workflow standards

## Acceptance Criteria

### AC 6.2.1: Package Scripts

**Given** the package.json
**When** development scripts are defined
**Then** all necessary scripts are available:
  - `dev` - Start development server
  - `build` - Production build
  - `preview` - Preview production build
  - `lint` - Run linter
  - `format` - Format code
  - `typecheck` - TypeScript validation

### AC 6.2.2: TypeScript Configuration

**Given** the TypeScript config
**When** strict mode is enabled
**Then** `tsconfig.json` has `strict: true`

### AC 6.2.3: Linting Setup

**Given** the project
**When** linting is configured
**Then** ESLint runs on `.ts`, `.astro`, and `.svelte` files

### AC 6.2.4: Formatting Setup

**Given** the project
**When** Prettier is configured
**Then** consistent formatting is applied across all files

### AC 6.2.5: Git Hooks

**Given** the project
**When** commits are made
**Then** pre-commit hooks run lint and format checks

### AC 6.2.6: VS Code Configuration

**Given** a VS Code user
**When** they open the project
**Then** recommended extensions are suggested
**And** workspace settings are applied

### AC 6.2.7: Environment Setup

**Given** a new developer
**When** they clone the repo
**Then** `.env.example` provides all needed variables

### AC 6.2.8: Dev Server Performance

**Given** the development server
**When** running `npm run dev`
**Then** hot reload works for all file types
**And** startup time is under 5 seconds

## Technical Notes

### Package.json Scripts

```json
{
  "name": "mosaic-bank-demo",
  "type": "module",
  "version": "1.0.0",
  "scripts": {
    "dev": "astro dev",
    "build": "astro check && astro build",
    "preview": "astro preview",
    "astro": "astro",
    "lint": "eslint . --ext .ts,.astro,.svelte",
    "lint:fix": "eslint . --ext .ts,.astro,.svelte --fix",
    "format": "prettier --write .",
    "format:check": "prettier --check .",
    "typecheck": "astro check && svelte-check",
    "prepare": "husky"
  }
}
```

### TypeScript Configuration

```json
// tsconfig.json
{
  "extends": "astro/tsconfigs/strict",
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "$lib/*": ["src/lib/*"],
      "$components/*": ["src/components/*"]
    },
    "types": ["astro/client"],
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "forceConsistentCasingInFileNames": true
  },
  "include": ["src/**/*", "astro.config.mjs"],
  "exclude": ["node_modules", "dist"]
}
```

### ESLint Configuration

```javascript
// eslint.config.js
import eslint from '@eslint/js';
import tseslint from 'typescript-eslint';
import eslintPluginAstro from 'eslint-plugin-astro';
import eslintPluginSvelte from 'eslint-plugin-svelte';

export default [
  eslint.configs.recommended,
  ...tseslint.configs.recommended,
  ...eslintPluginAstro.configs.recommended,
  ...eslintPluginSvelte.configs['flat/recommended'],
  {
    files: ['**/*.ts', '**/*.astro', '**/*.svelte'],
    rules: {
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      '@typescript-eslint/no-explicit-any': 'warn',
      'no-console': ['warn', { allow: ['warn', 'error'] }],
    },
  },
  {
    ignores: ['dist/', 'node_modules/', '.astro/'],
  },
];
```

### Prettier Configuration

```json
// .prettierrc
{
  "semi": true,
  "singleQuote": true,
  "tabWidth": 2,
  "trailingComma": "es5",
  "printWidth": 100,
  "plugins": ["prettier-plugin-astro", "prettier-plugin-svelte"],
  "overrides": [
    {
      "files": "*.astro",
      "options": {
        "parser": "astro"
      }
    },
    {
      "files": "*.svelte",
      "options": {
        "parser": "svelte"
      }
    }
  ]
}
```

```text
// .prettierignore
dist/
node_modules/
.astro/
pnpm-lock.yaml
package-lock.json
```

### Husky Git Hooks

```bash
# Install husky
npm install -D husky lint-staged

# Initialize husky
npx husky init
```

```bash
# .husky/pre-commit
npm run lint-staged
```

```json
// package.json addition
{
  "lint-staged": {
    "*.{ts,astro,svelte}": ["eslint --fix", "prettier --write"],
    "*.{json,md,css}": ["prettier --write"]
  }
}
```

### VS Code Configuration

```json
// .vscode/extensions.json
{
  "recommendations": [
    "astro-build.astro-vscode",
    "svelte.svelte-vscode",
    "bradlc.vscode-tailwindcss",
    "esbenp.prettier-vscode",
    "dbaeumer.vscode-eslint"
  ]
}
```

```json
// .vscode/settings.json
{
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": "explicit"
  },
  "[astro]": {
    "editor.defaultFormatter": "astro-build.astro-vscode"
  },
  "[svelte]": {
    "editor.defaultFormatter": "svelte.svelte-vscode"
  },
  "typescript.tsdk": "node_modules/typescript/lib",
  "tailwindCSS.experimental.classRegex": [
    ["class:list={([^}]*)}", "'([^']*)'"]
  ]
}
```

### Dev Dependencies

```json
{
  "devDependencies": {
    "@eslint/js": "^9.0.0",
    "@types/node": "^20.0.0",
    "eslint": "^9.0.0",
    "eslint-plugin-astro": "^1.0.0",
    "eslint-plugin-svelte": "^2.0.0",
    "husky": "^9.0.0",
    "lint-staged": "^15.0.0",
    "prettier": "^3.0.0",
    "prettier-plugin-astro": "^0.14.0",
    "prettier-plugin-svelte": "^3.0.0",
    "svelte-check": "^4.0.0",
    "typescript": "^5.0.0",
    "typescript-eslint": "^8.0.0"
  }
}
```

### Environment Example File

```bash
# .env.example

# ===========================================
# Mosaic Bank Demo - Environment Configuration
# ===========================================

# Optimizely Graph API
# Get these from: Optimizely CMS > Settings > API Keys
OPTIMIZELY_GRAPH_GATEWAY=https://cg.optimizely.com
OPTIMIZELY_GRAPH_SINGLE_KEY=
OPTIMIZELY_GRAPH_APP_KEY=

# Preview Mode
# Generate a secure random string for this
OPTIMIZELY_PREVIEW_SECRET=

# Optional: Feature Experimentation
# OPTIMIZELY_FX_SDK_KEY=

# Development Settings
# NODE_ENV=development
```

### EditorConfig

```ini
# .editorconfig
root = true

[*]
indent_style = space
indent_size = 2
end_of_line = lf
charset = utf-8
trim_trailing_whitespace = true
insert_final_newline = true

[*.md]
trim_trailing_whitespace = false
```

## Dependencies

- **Blocked by**: Story 1.1 (Project Initialization)
- **Blocks**: None
- **Can parallel with**: All other stories

## Definition of Done

- [ ] All package.json scripts working
- [ ] TypeScript strict mode enabled
- [ ] ESLint configured for .ts, .astro, .svelte
- [ ] Prettier configured with plugins
- [ ] Husky pre-commit hooks working
- [ ] VS Code extensions recommended
- [ ] VS Code settings configured
- [ ] `.env.example` complete
- [ ] `npm run dev` starts under 5 seconds
- [ ] Hot reload works for all file types
