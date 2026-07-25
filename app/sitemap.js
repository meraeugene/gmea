import { siteUrl } from "../src/data/site.js";

export default function sitemap() {
  const lastModified = new Date();
  return [
    { url: `${siteUrl}/`, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/electronics`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/solar`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/rental`, lastModified, changeFrequency: "weekly", priority: 0.9 },
  ];
}
