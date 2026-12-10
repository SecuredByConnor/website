import type { BuiltWith } from '../lib/taxonomy';

// Python practice tools for the Projects page. The practice tracks themselves are
// planned in ~/projects/PLAN.md and tracked in INDEX.md; the Progress page shows
// Phase 1 progress from src/data/roadmap.ts.

// Set this to the repo's URL once it is public.
export const PYTHON_REPO: string | undefined = undefined;

// Finished tools from the Python practice track. They join the Tools list on the
// Projects page with a "Python practice" tag. builtWith defaults to 'me' (Built by me).
export const pythonTools: {
	title: string;
	summary: string;
	path?: string;
	builtWith?: BuiltWith;
}[] = [];
