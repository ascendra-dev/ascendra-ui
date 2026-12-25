import assert from "node:assert/strict";
import { test } from "node:test";
import {
  DEFAULT_THEME_SETTINGS,
  themeProblems,
  type ThemeModes,
} from "../ascendra-ui/components/theme/theme-settings.ts";

const both = (primary: string, extra = {}): ThemeModes => {
  const s = { ...DEFAULT_THEME_SETTINGS, preset: "custom", primary, ...extra };
  return { light: s, dark: s };
};

test("the library default and a deep green brand have no problems", () => {
  assert.deepEqual(themeProblems(both(DEFAULT_THEME_SETTINGS.primary)), []);
  assert.deepEqual(themeProblems(both("#016836")), []);
});

test("a pale brand fails as text on white, so it is a problem in light mode", () => {
  const problems = themeProblems(both("#ffe066"));
  assert.ok(
    problems.some((p) => p.mode === "light" && p.check.id === "link-text"),
    JSON.stringify(problems),
  );
  assert.ok(problems.every((p) => p.check.level === "fail"));
});

test("a problem in either mode counts, and names its mode", () => {
  const pale = { ...DEFAULT_THEME_SETTINGS, preset: "custom", primary: "#ffe066" };
  const problems = themeProblems({ light: pale, dark: DEFAULT_THEME_SETTINGS });
  assert.ok(problems.length > 0 && problems.every((p) => p.mode === "light"));
});

test("a green brand next to the success colour is a warning, never a problem", () => {
  const problems = themeProblems(both("#16a34a", { fixStatusClash: false }));
  assert.ok(problems.every((p) => !p.check.id.endsWith("-clash")));
});
