import { Feed } from "feed";
import { getArtifacts } from "utils";

const SITE_URL = process.env.NODE_ENV === "production" ? "https://chora.studio" : "http://localhost:3000";

function getAllArtifacts() {
  return [
    ...getArtifacts('reports').filter(a => a.status === "active"),
  ]
}

export function buildFeed() {
  const feed = new Feed({
    title: "Chora Studio",
    description: "Chora Studio",
    id: SITE_URL,
    link: SITE_URL,
    language: "en",
    favicon: `${SITE_URL}/favicon.ico`,
    feedLinks: {
      atom: `${SITE_URL}/feed/atom`,
      json: `${SITE_URL}/feed/json`,
      rss2: `${SITE_URL}/feed/rss`,
    },
    author: { name: "Chora Studio" },
    copyright: "Creative Commons",
    ttl: 60,
  });

  for (const a of getAllArtifacts()) {
    feed.addItem({
      title: a.title,
      id: `${SITE_URL}/research/${a.category}/${a.id}`,
      link: `${SITE_URL}/research/${a.category}/${a.id}`,
      description: a.description,
      date: a.updated,
      published: a.created,
      author: [{ name: a.author }],
      category: [{ name: a.category }],
      // content: a.content,
      // audio: a.audio,
      // video: a.video,
      copyright: "Creative Commons",
    });
  }

  return feed;
}
