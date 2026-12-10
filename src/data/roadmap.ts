import type { TopicId } from '../lib/taxonomy';

// Learning progress. Update a topic's status as you work through it.
// Whether a topic has been tested in a box is worked out from write-up headers, so it is not set here.

export type TopicStatus = 'studied' | 'in-progress' | 'planned';

export const TOPIC_STATUS_LABELS: Record<TopicStatus, string> = {
	studied: 'Studied',
	'in-progress': 'In progress',
	planned: 'Planned',
};

export const roadmap: { topic: TopicId; status: TopicStatus }[] = [
	{ topic: 'api-testing', status: 'studied' },
	{ topic: 'graphql', status: 'studied' },
	{ topic: 'jwt', status: 'studied' },
	{ topic: 'oauth', status: 'studied' },
	{ topic: 'ssrf', status: 'studied' },
	{ topic: 'nosql', status: 'planned' },
	{ topic: 'business-logic', status: 'planned' },
];

export type Certification = {
	name: string;
	issuer: string;
	status: 'held' | 'in-progress' | 'planned';
	year?: number;
	url?: string;
};

export const CERT_STATUS_LABELS: Record<Certification['status'], string> = {
	held: 'Held',
	'in-progress': 'In progress',
	planned: 'Planned',
};

// The certifications sections on Progress and About stay hidden while this list is empty.
export const certifications: Certification[] = [
	{
		name: 'Burp Suite Certified Practitioner (BSCP)',
		issuer: 'PortSwigger',
		status: 'in-progress',
		url: 'https://portswigger.net/web-security/certification',
	},
	{
		name: 'Offensive Security Certified Professional (OSCP)',
		issuer: 'OffSec',
		status: 'planned',
		url: 'https://www.offsec.com/courses/pen-200/',
	},
];
