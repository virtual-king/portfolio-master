import { paths, host } from "./seo";
export default function sitemap() {
  return paths.map((path) => ({ url: host + path }));
}
