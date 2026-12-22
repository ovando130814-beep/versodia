import rss from '@astrojs/rss';
import { getPublishedPoems } from '../lib/poems';

export async function GET(context) {
  const poems = await getPublishedPoems();

  return rss({
    title: 'Verso Diario',
    description: 'Un poema nuevo cada día.',
    site: context.site,
    items: poems.map((poem) => ({
      title: poem.data.title,
      pubDate: poem.data.date,
      description: poem.data.excerpt ?? '',
      link: `/poemas/${poem.id}/`,
    })),
    customData: '<language>es</language>',
  });
}
