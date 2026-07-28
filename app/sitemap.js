import { siteUrl } from "../src/data/site.js";

export default function sitemap() {
  const lastModified = new Date();
  return [
    { url: `${siteUrl}/`, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/electronics`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/cctv`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/fire-alarm-fdas`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/fiber-network-installation`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/solar`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/rental`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/backhoe-rental`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/dump-truck-rental`, lastModified, changeFrequency: "weekly", priority: 0.9 },
  ];
}
