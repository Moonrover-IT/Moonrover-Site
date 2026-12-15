import { getCollection } from 'astro:content';

/** Published services, sorted by `order`. */
export async function getServices() {
  const all = await getCollection('services', ({ data }) => !data.draft);
  return all.sort((a, b) => a.data.order - b.data.order);
}

/** Published pages, excluding drafts. */
export async function getPages() {
  return getCollection('pages', ({ data }) => !data.draft);
}
