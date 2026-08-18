# AGENTS.md

## About This Project

This is a test app for qwen3.8:27b. It is a simple web app written in React.

This is a public experiment: the repo is checked into GitHub for everyone to see. All prompts given to the model during development **must be recorded in [prompts.md](prompts.md)** (verbatim, in order, with dates) before acting on them, so the full conversation driving the app's evolution is visible to readers.

## Prompt Log

- Every prompt from the user that leads to work in this repo must be appended to [prompts.md](prompts.md).
- Record prompts verbatim (no paraphrasing or editing), numbered in the order received.
- Include a date and a short note on what the prompt resulted in.
- This log is a first-class part of the experiment — treat it as carefully as the code.

## Testing

- **We are not writing any tests at the moment.** Do not add test files, test setups, or test-related dependencies without explicit instruction.

## App Spec

- The current specification of the app lives in [SPEC.md](SPEC.md).
- When a prompt changes intended behavior or features, update SPEC.md to reflect the new spec.
- The code and SPEC.md should never disagree; if they do, flag it.

## Coding Principles

Focus on keeping the code clean, easy to understand, and maintainable:

- **Keep components small and focused** — one component, one responsibility. Split components when they grow unwieldy.
- **Keep components simple and readable** — prefer clear, straightforward code over clever abstractions.
- **Early returns over nesting** — avoid deep conditionals; bail out early.
- **Colocate related code** — keep component logic, child components, and styles close together. Extract only when things are reused.
- **Lift state as low as possible** — local state in the component that needs it; only hoist when shared.
- **Avoid unnecessary re-renders and wasted work** — but do not reach for premature memoization (`React.memo`, `useMemo`, `useCallback`) unless there is a known performance problem.
- **Name things clearly** — component names in PascalCase, hooks with a `use` prefix, descriptive function and variable names.
- **Do not add dependencies without good reason** — prefer the React ecosystem built-ins (hooks, context) and keep the bundle lean.
- **Do not over-engineer** — no speculative abstractions, prop-drilling gymnastics, or "just in case" configuration.
- **Write self-documenting code** — reserve comments for *why*, not *what*.

## General

- Follow the existing patterns, style, and conventions in the codebase.
- Prefer the smallest change that solves the problem.
