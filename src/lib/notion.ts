import { Client } from '@notionhq/client';

const notion = new Client({ auth: import.meta.env.NOTION_TOKEN });
const DATABASE_ID = '32012ef9-d39c-81d9-9e20-c16f93b311bf';

export async function getPublishedPosts() {
  const response = await notion.databases.query({
    database_id: DATABASE_ID,
    filter: {
      property: 'Status',
      select: { equals: 'Published' }
    },
    sorts: [{ property: 'Date', direction: 'descending' }]
  });
  return response.results;
}

export async function getPageContent(pageId: string) {
  const blocks = await notion.blocks.children.list({ block_id: pageId });
  return blocks.results;
}

export async function getPostBySlug(slug: string) {
  const response = await notion.databases.query({
    database_id: DATABASE_ID,
    filter: {
      property: 'Slug',
      rich_text: { equals: slug }
    }
  });
  return response.results[0] || null;
}
