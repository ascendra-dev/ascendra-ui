import assert from "node:assert/strict";
import { test } from "node:test";
import {
  DEFAULT_THEME_SETTINGS,
  localThemeStore,
  SIDEBAR_TEXTURES,
  themeSettingsToCss,
  type ThemeStorage,
} from "../ascendra-ui/components/theme/theme-settings.ts";

function memoryStorage(): ThemeStorage {
  const items = new Map<string, string>();
  return {
    getItem: (k) => items.get(k) ?? null,
    setItem: (k, v) => void items.set(k, v),
    removeItem: (k) => void items.delete(k),
  };
}

test("a theme saved with the old photo sidebar loads as the default texture", async () => {
  const storage = memoryStorage();
  const old = {
    ...DEFAULT_THEME_SETTINGS,
    sideBar: "photo",
    sideBarImage: "/showcase/sidebar-school.jpg",
    sideBarImagePosition: "25% bottom",
  };
  storage.setItem("ascendra:theme-settings", JSON.stringify({ light: old, dark: old }));
  const loaded = await localThemeStore(undefined, storage).load();
  assert.equal(loaded?.light.sideBar, "texture");
  assert.equal(loaded?.light.sideBarTexture, "science");
  assert.equal("sideBarImage" in (loaded?.light ?? {}), false);
});

test("an unknown texture loads as the default one", async () => {
  const storage = memoryStorage();
  const odd = { ...DEFAULT_THEME_SETTINGS, sideBar: "texture", sideBarTexture: "nope" };
  storage.setItem("ascendra:theme-settings", JSON.stringify({ light: odd, dark: odd }));
  assert.equal((await localThemeStore(undefined, storage).load())?.dark.sideBarTexture, "science");
});

test("the CSS names a texture only when it is not the default, and the variant", () => {
  const chalk = themeSettingsToCss({ ...DEFAULT_THEME_SETTINGS, sideBar: "texture", sideBarTexture: "chalkboard" });
  assert.match(chalk, /--sidebar-texture: var\(--sidebar-texture-chalkboard\)/);
  assert.match(chalk, /variant="texture"/);
  const science = themeSettingsToCss({ ...DEFAULT_THEME_SETTINGS, sideBar: "texture", sideBarTexture: "science" });
  assert.doesNotMatch(science, /--sidebar-texture:/);
});

test("every texture has a name, and the credited ones name their author", () => {
  assert.deepEqual(
    SIDEBAR_TEXTURES.map((t) => t.id),
    ["science", "chalkboard"],
  );
  for (const t of SIDEBAR_TEXTURES) {
    assert.ok(t.name);
    if (t.credit) assert.match(t.credit, /^designed by .+ - Magnific\.com$/);
  }
});
