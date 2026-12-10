import { getCollection } from 'astro:content';

// Drafts show on the local dev server only, never in a production build.
const visible = ({ data }: { data: { draft?: boolean } }) => import.meta.env.DEV || !data.draft;

export async function getWriteups() {
	const entries = await getCollection('writeups', visible);
	return entries.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getNotes() {
	const entries = await getCollection('notes', visible);
	return entries.sort((a, b) => b.data.updated.valueOf() - a.data.updated.valueOf());
}

export async function getProjects() {
	const entries = await getCollection('projects');
	return entries.sort((a, b) => a.data.order - b.data.order || a.data.name.localeCompare(b.data.name));
}

export function formatDate(date: Date) {
	return date.toLocaleDateString('en-GB', {
		day: 'numeric',
		month: 'short',
		year: 'numeric',
		timeZone: 'UTC',
	});
}
