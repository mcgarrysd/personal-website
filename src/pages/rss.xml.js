import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE_DESCRIPTION, SITE_TITLE } from '../consts';
import { byNewest } from '../utils/articles';

export async function GET(context) {
  const articles = (await getCollection('writing', ({ data }) => !data.draft)).sort(byNewest);

  return rss({
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    site: context.site,
    items: articles.map((article) => ({
      title: article.data.title,
      description: article.data.description,
      pubDate: article.data.published,
      link: `/writing/${article.id}/`,
      categories: article.data.tags,
    })),
    customData: '<language>en-ca</language>',
  });
}
