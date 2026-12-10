import { TOPIC_IDS, type TopicId } from '../lib/taxonomy';

// Learning progress, trimmed for the public site: for each phase, only what is done,
// what is in progress and the next step. The full plan stays private in
// ~/projects/UPSKILLING-PLAN.md, PLAN.md and INDEX.md. This page is public, so keep
// anything about job moves, employers or clients out of it.
// To update: move a line from next, to inProgress, to done.

// ---- Web Security Academy topics -------------------------------------------------

export type TopicStatus = 'studied' | 'in-progress' | 'not-started';

// Topics not listed here are 'not-started'. Add newly finished topics at the end: this drives
// the topics studied count (home and Progress pages) and the Progress page's "Studied:" tags,
// which appear in the order listed here.
const topicStatus: Partial<Record<TopicId, TopicStatus>> = {
	'api-testing': 'studied',
	graphql: 'studied',
	jwt: 'studied',
	oauth: 'studied',
	ssrf: 'studied',
};


// Studied topics in the order they were finished.
export const studiedTopics: TopicId[] = (Object.keys(topicStatus) as TopicId[]).filter(
	(t) => topicStatus[t] === 'studied',
);

export const webTopics: { topic: TopicId; status: TopicStatus }[] = TOPIC_IDS.map((topic) => ({
	topic,
	status: topicStatus[topic] ?? 'not-started',
}));

// ---- Current phase ------------------------------------------------------------------

// Phase 1 is shown as progress bars. A bar appears only once its track has progress;
// until then the track is covered by a "Now:" line. Update the numbers and lines here
// as things move. Full detail stays in ~/projects/PLAN.md and INDEX.md.
export const currentPhase = {
	number: '1',
	title: 'Web and API security, Python and BSCP',
	academy: {
		next: 'NoSQL injection and business logic',
	},
	mooc: {
		name: 'Python MOOC',
		partsDone: 0, // the bar appears once this is 1 or more
		totalParts: 14,
	},
	boxes: {
		next: 'Box 02, Practitioner tier', // shown once the first box is solved
	},
	codeReview: {
		next: 'Code review of the next solved box', // shown once the first review is done
	},
	// Lines for tracks that have no bar yet. Each hides itself once its bar appears:
	// 'boxes' once the first box is solved, 'mooc' once a MOOC part is done, and
	// 'review' (shown only after a box is solved) once the first code review is done.
	now: [
		{ text: 'solving Box 01, with its code review to follow', until: 'boxes' },
		{ text: 'code review of Box 01', until: 'review' },
		{ text: 'working through Part 1 of the Python MOOC', until: 'mooc' },
	] as { text: string; until: 'boxes' | 'review' | 'mooc' }[],
};

// The next one or two phases, in muted text at the bottom of the card.
export const comingUp: { number: string; title: string }[] = [
	{ number: '2', title: 'Active Directory' },
	{ number: '3', title: 'OSCP' },
];

// ---- Certifications -----------------------------------------------------------------

export type Certification = {
	name: string;
	short: string; // short name used in running text, such as the About intro
	issuer: string;
	status: 'held' | 'in-progress' | 'planned';
	next?: boolean; // the next planned certification; other planned ones are not shown
	year?: number;
	url?: string;
};

export const CERT_STATUS_LABELS: Record<Certification['status'], string> = {
	held: 'Held',
	'in-progress': 'In progress',
	planned: 'Next',
};

// The full list is in the private plan; only held, in-progress and next are kept here.
export const certifications: Certification[] = [
	{
		name: 'Burp Suite Certified Practitioner (BSCP)',
		short: 'BSCP',
		issuer: 'PortSwigger',
		status: 'in-progress',
		url: 'https://portswigger.net/web-security/certification',
	},
	{
		name: 'Offensive Security Certified Professional (OSCP)',
		short: 'OSCP',
		issuer: 'OffSec',
		status: 'planned',
		next: true,
		url: 'https://www.offsec.com/courses/pen-200/',
	},
];
