// The fixed lists that write-up and note headers are checked against.
// To add a topic, add a line here, then (if it is on the roadmap) add it to src/data/roadmap.ts.

export const TOPICS = {
	'api-testing': 'API testing',
	graphql: 'GraphQL',
	jwt: 'JWT',
	oauth: 'OAuth / OIDC',
	ssrf: 'SSRF',
	nosql: 'NoSQL injection',
	'business-logic': 'Business logic',
} as const;

export type TopicId = keyof typeof TOPICS;
export const TOPIC_IDS = Object.keys(TOPICS) as [TopicId, ...TopicId[]];

// Difficulty tiers follow PortSwigger's lab levels.
export const DIFFICULTIES = ['apprentice', 'practitioner', 'expert'] as const;
export type Difficulty = (typeof DIFFICULTIES)[number];

export const DIFFICULTY_LABELS: Record<Difficulty, string> = {
	apprentice: 'Apprentice',
	practitioner: 'Practitioner',
	expert: 'Expert',
};

export const NOTE_CATEGORIES = ['technique', 'payloads'] as const;
export type NoteCategory = (typeof NOTE_CATEGORIES)[number];

export const NOTE_CATEGORY_LABELS: Record<NoteCategory, string> = {
	technique: 'Technique notes',
	payloads: 'Payload lists',
};

export const PROJECT_STATUSES = ['active', 'in-development', 'maintained', 'archived'] as const;
export type ProjectStatus = (typeof PROJECT_STATUSES)[number];

export const PROJECT_STATUS_LABELS: Record<ProjectStatus, string> = {
	active: 'Active',
	'in-development': 'In development',
	maintained: 'Maintained',
	archived: 'Archived',
};
