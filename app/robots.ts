import { host } from "./seo";
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: host + "/sitemap.xml",
  };
}
