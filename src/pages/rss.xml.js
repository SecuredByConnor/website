import rss from '@astrojs/rss';
import { SITE } from '../consts';
import { getWriteups } from '../lib/content';

export async function GET(context) {
	const writeups = await getWriteups();
	return rss({
		title: `${SITE.title} write-ups`,
		description: SITE.description,
		site: context.site,
		items: writeups.map(({ entry }) => ({
			title: entry.data.title,
			description: entry.data.summary,
			pubDate: entry.data.date,
			link: `/writeups/${entry.id}/`,
		})),
	});
}
