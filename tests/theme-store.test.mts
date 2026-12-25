import assert from "node:assert/strict";
import { test } from "node:test";
import {
  DEFAULT_THEME_SETTINGS,
  localThemeStore,
  type ThemeModes,
  type ThemeStorage,
} from "../ascendra-ui/components/theme/theme-settings.ts";

function memoryStorage(): ThemeStorage & { keys(): string[] } {
  const items = new Map<string, string>();
  return {
    getItem: (key) => items.get(key) ?? null,
    setItem: (key, value) => void items.set(key, value),
    removeItem: (key) => void items.delete(key),
    keys: () => [...items.keys()].sort(),
  };
}

const green = { ...DEFAULT_THEME_SETTINGS, preset: "custom", primary: "#016836" };
const blue = { ...DEFAULT_THEME_SETTINGS, preset: "custom", primary: "#1d4ed8" };
const both = (s: typeof green): ThemeModes => ({ light: s, dark: s });

test("two scopes keep separate themes on one device", async () => {
  const storage = memoryStorage();
  const a = localThemeStore("person-a", storage);
  const b = localThemeStore("person-b", storage);
  await a.save(both(green));
  await b.save(both(blue));
  assert.equal((await a.load())?.light.primary, "#016836");
  assert.equal((await b.load())?.light.primary, "#1d4ed8");
  await a.saveNamed("Mine", green, "light");
  assert.equal((await a.listSaved()).length, 1);
  assert.deepEqual(await b.listSaved(), []);
});

test("nothing saved loads null; saving null clears the choice", async () => {
  const store = localThemeStore("person-a", memoryStorage());
  assert.equal(await store.load(), null);
  await store.save(both(green));
  await store.save(null);
  assert.equal(await store.load(), null);
});

test("the unscoped store reads the keys the Theme Builder has always used", async () => {
  const storage = memoryStorage();
  storage.setItem("ascendra:theme-settings", JSON.stringify({ light: green, dark: blue }));
  storage.setItem(
    "ascendra:saved-themes",
    JSON.stringify([{ id: "saved-1", name: "Old", mode: "dark", settings: blue }]),
  );
  const store = localThemeStore(undefined, storage);
  const modes = await store.load();
  assert.equal(modes?.light.primary, "#016836");
  assert.equal(modes?.dark.primary, "#1d4ed8");
  assert.deepEqual(
    (await store.listSaved()).map((t) => t.name),
    ["Old"],
  );
});

test("a scoped store writes only its own keys, with the CSS the pre-paint script applies", async () => {
  const storage = memoryStorage();
  const store = localThemeStore("person-a", storage);
  await store.save(both(green));
  await store.saveNamed("Mine", green, "dark");
  assert.deepEqual(storage.keys(), ["ascendra:saved-themes:person-a", "ascendra:theme-settings:person-a"]);
  const saved = JSON.parse(storage.getItem("ascendra:theme-settings:person-a")!);
  assert.match(saved.applied.css, /--primary: #016836/);
});

test("removing a saved theme keeps the others; saving one by name does not choose it", async () => {
  const store = localThemeStore("person-a", memoryStorage());
  const first = await store.saveNamed("First", green, "light");
  await store.saveNamed("Second", blue, "light");
  await store.removeSaved(first.id);
  assert.deepEqual(
    (await store.listSaved()).map((t) => t.name),
    ["Second"],
  );
  assert.equal(await store.load(), null);
});
