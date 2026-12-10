// The fixed lists that box, write-up and note headers are checked against.
// Topics are PortSwigger's Web Security Academy topics, in the Academy's order.
// To add one, add a line here and a matching line in src/data/roadmap.ts.

export const TOPICS = {
	'sql-injection': 'SQL injection',
	xss: 'Cross-site scripting',
	csrf: 'CSRF',
	clickjacking: 'Clickjacking',
	dom: 'DOM-based vulnerabilities',
	cors: 'CORS',
	xxe: 'XXE injection',
	ssrf: 'SSRF',
	'request-smuggling': 'HTTP request smuggling',
	'command-injection': 'OS command injection',
	ssti: 'Server-side template injection',
	'path-traversal': 'Path traversal',
	'access-control': 'Access control',
	authentication: 'Authentication',
	websockets: 'WebSockets',
	'cache-poisoning': 'Web cache poisoning',
	deserialisation: 'Insecure deserialisation',
	'information-disclosure': 'Information disclosure',
	'business-logic': 'Business logic',
	'host-header': 'HTTP Host header attacks',
	oauth: 'OAuth / OIDC',
	'file-upload': 'File upload',
	jwt: 'JWT',
	'essential-skills': 'Essential skills',
	'prototype-pollution': 'Prototype pollution',
	graphql: 'GraphQL',
	'race-conditions': 'Race conditions',
	nosql: 'NoSQL injection',
	'api-testing': 'API testing',
	'web-llm': 'Web LLM attacks',
	'cache-deception': 'Web cache deception',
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

// Who built a tool, shown as a tag on the Projects page. Each tool's README carries a matching note.
export const BUILT_WITH = ['me', 'ai-assisted'] as const;
export type BuiltWith = (typeof BUILT_WITH)[number];

export const BUILT_WITH_LABELS: Record<BuiltWith, string> = {
	me: 'Built by me',
	'ai-assisted': 'Built with AI assistance',
};
