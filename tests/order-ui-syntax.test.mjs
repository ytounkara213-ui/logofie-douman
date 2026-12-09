import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

for (const file of ["../index.html", "../admin.html"]) {
  test(file + " embedded JavaScript has valid syntax", async () => {
    const html = await readFile(new URL(file, import.meta.url), "utf8");
    const scripts = [...html.matchAll(/<script(?:\\s[^>]*)?>([\\s\\S]*?)<\\/script>/gi)]
      .map(match => match[1]).filter(source => source.trim());
    assert.ok(scripts.length > 0, "expected at least one inline script");
    for (const source of scripts) assert.doesNotThrow(() => new Function(source));
  });
}
