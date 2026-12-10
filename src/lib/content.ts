import { getCollection } from 'astro:content';
import type { CollectionEntry } from 'astro:content';

// Drafts show on the local dev server only, never in a production build.
const visible = ({ data }: { data: { draft?: boolean } }) => import.meta.env.DEV || !data.draft;

export type Box = CollectionEntry<'boxes'>;
export type Writeup = CollectionEntry<'writeups'>;
export type WriteupWithBox = { entry: Writeup; box: Box };
export type BoxWithWriteup = { box: Box; writeup?: Writeup };

async function boxesById() {
	const boxes = await getCollection('boxes', visible);
	return new Map(boxes.map((b) => [b.id, b]));
}

/** Published write-ups, newest first, each with the box it covers. */
export async function getWriteups(): Promise<WriteupWithBox[]> {
	const byId = await boxesById();
	const entries = await getCollection('writeups', visible);
	return entries
		.map((entry) => {
			const box = byId.get(entry.data.box.id);
			if (!box) {
				throw new Error(
					`Write-up "${entry.id}" points at box "${entry.data.box.id}", which is missing or still a draft.`,
				);
			}
			return { entry, box };
		})
		.sort((a, b) => b.entry.data.date.valueOf() - a.entry.data.date.valueOf());
}

/** Solved boxes, most recently solved first, each with its write-up if one is published. */
export async function getBoxes(): Promise<BoxWithWriteup[]> {
	const boxes = [...(await boxesById()).values()];
	const writeups = await getWriteups();
	return boxes
		.sort((a, b) => b.data.solved.valueOf() - a.data.solved.valueOf() || b.data.number - a.data.number)
		.map((box) => ({ box, writeup: writeups.find((w) => w.box.id === box.id)?.entry }));
}

export async function getNotes() {
	const entries = await getCollection('notes', visible);
	return entries.sort((a, b) => b.data.updated.valueOf() - a.data.updated.valueOf());
}

export async function getProjects() {
	const entries = await getCollection('projects');
	return entries.sort((a, b) => a.data.order - b.data.order || a.data.name.localeCompare(b.data.name));
}

export function boxLabel(box: Box) {
	return `Box ${String(box.data.number).padStart(2, '0')}: ${box.data.title}`;
}

export function formatDate(date: Date) {
	return date.toLocaleDateString('en-GB', {
		day: 'numeric',
		month: 'short',
		year: 'numeric',
		timeZone: 'UTC',
	});
}
