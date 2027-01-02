import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { articleSetSha256, exportedArticleSha256 } from "region-intel/corpus_editions";

type ExportedArticle = Parameters<typeof exportedArticleSha256>[0] & {
  exportedArticleSha256: string;
};

test("Davis public articles match the manifest and the accepted edition", () => {
  const { articles }: { articles: ExportedArticle[] } = JSON.parse(
    readFileSync("pages-data/davis-ca-code.json", "utf8"),
  );
  const manifest = JSON.parse(readFileSync("pages-data/manifest.json", "utf8"));
  const report = JSON.parse(readFileSync("pages-data/verification-report.json", "utf8"));

  expect(articles.length).toBeGreaterThan(0);
  expect(articles.map(a => a.guid).sort()).toEqual(Object.keys(manifest.articles).sort());
  const exports = new Set<string>();
  for (const article of articles) {
    const entry = manifest.articles[article.guid];
    expect(entry.guid).toBe(article.guid);
    expect(entry.sectionCount).toBe(article.sections.length);
    // Several Davis article IDs can share the same source HTML.
    expect(entry.sha256).toBe(article.sha256);
    const digest = exportedArticleSha256(article);
    expect(article.exportedArticleSha256).toBe(digest);
    exports.add(digest);
  }
  expect(exports.size).toBe(articles.length);
  expect(articleSetSha256(articles)).toBe(report.binding.articleSetSha256);
});
