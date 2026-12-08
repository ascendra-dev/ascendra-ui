import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  DEFAULT_THEME_SETTINGS,
  cacheTheme,
  cachedThemeScript,
  hasCachedTheme,
  readCachedTheme,
  resolveTheme,
  setThemeCacheOwner,
  type ThemeModes,
  type ThemeStorage,
} from '../ascendra-ui/components/layout/theme-settings.ts';

function memoryStorage(): ThemeStorage {
  const items = new Map<string, string>();
  return {
    getItem: (key) => items.get(key) ?? null,
    setItem: (key, value) => void items.set(key, value),
    removeItem: (key) => void items.delete(key),
  };
}

const theme = (primary: string, neutrals: 'classic' | 'tinted' = 'classic'): ThemeModes => {
  const s = { ...DEFAULT_THEME_SETTINGS, preset: 'custom', primary, neutrals };
  return { light: s, dark: s };
};
const school = theme('#016836');
const personal = theme('#1d4ed8', 'tinted');

/** Runs a pre-paint script against a page with only what the script touches. */
function runScript(script: string, storage: ThemeStorage) {
  const attrs = new Map<string, string>([['data-theme', 'classic']]);
  let style: { id: string; textContent: string } | null = null;
  const document = {
    documentElement: {
      setAttribute: (k: string, v: string) => void attrs.set(k, v),
      removeAttribute: (k: string) => void attrs.delete(k),
    },
    getElementById: () => style,
    createElement: () => ({ id: '', textContent: '' }),
    head: { appendChild: (el: { id: string; textContent: string }) => void (style = el) },
  };
  new Function('localStorage', 'document', script)(storage, document);
  return { css: (style as { textContent: string } | null)?.textContent ?? null, attrs };
}

test('the user theme wins over the tenant theme, and neither means the app own CSS', () => {
  assert.equal(resolveTheme({ tenant: school, user: personal }), personal);
  assert.equal(resolveTheme({ tenant: school, user: null }), school);
  assert.equal(resolveTheme({}), null);
});

test('nothing cached: no theme to read, and the app waits', () => {
  const storage = memoryStorage();
  assert.equal(readCachedTheme('user', storage), undefined);
  assert.equal(hasCachedTheme(storage), false);
  setThemeCacheOwner({ userId: 'u1', tenantId: 't1' }, storage);
  assert.equal(hasCachedTheme(storage), false);
});

test('a cached person reads their resolved theme; the tenant cache keeps the tenant theme', () => {
  const storage = memoryStorage();
  cacheTheme({ userId: 'u1', tenantId: 't1' }, { tenant: school, user: personal }, storage);
  assert.equal(hasCachedTheme(storage), true);
  assert.equal(readCachedTheme('user', storage)?.light.primary, '#1d4ed8');
  assert.equal(readCachedTheme('tenant', storage)?.light.primary, '#016836');
});

test('the app own CSS is cached too, so a person with no theme still paints at once', () => {
  const storage = memoryStorage();
  cacheTheme({ userId: 'u1', tenantId: 't1' }, {}, storage);
  assert.equal(readCachedTheme('user', storage), null);
  assert.equal(hasCachedTheme(storage), true);
});

test('a second person on the device leaves the first person cache untouched', () => {
  const storage = memoryStorage();
  cacheTheme({ userId: 'u1', tenantId: 't1' }, { tenant: school, user: personal }, storage);
  cacheTheme({ userId: 'u2', tenantId: 't1' }, { tenant: school }, storage);
  assert.equal(readCachedTheme('user', storage)?.light.primary, '#016836');
  setThemeCacheOwner({ userId: 'u1', tenantId: 't1' }, storage);
  assert.equal(readCachedTheme('user', storage)?.light.primary, '#1d4ed8');
});

test('the user script paints the last owner theme; the tenant script paints only the tenant theme', () => {
  const storage = memoryStorage();
  cacheTheme({ userId: 'u1', tenantId: 't1' }, { tenant: school, user: personal }, storage);
  const app = runScript(cachedThemeScript('user'), storage);
  assert.match(app.css ?? '', /--primary: #1d4ed8/);
  assert.equal(app.attrs.get('data-theme'), undefined);
  assert.equal(app.attrs.get('data-theme-light'), 'tinted');
  const signIn = runScript(cachedThemeScript('tenant'), storage);
  assert.match(signIn.css ?? '', /--primary: #016836/);
  assert.doesNotMatch(signIn.css ?? '', /#1d4ed8/);
});

test('the scripts leave the page alone with nothing cached or the app own CSS cached', () => {
  const empty = runScript(cachedThemeScript('user'), memoryStorage());
  assert.equal(empty.css, null);
  assert.equal(empty.attrs.get('data-theme'), 'classic');
  const storage = memoryStorage();
  cacheTheme({ userId: 'u1' }, {}, storage);
  assert.equal(runScript(cachedThemeScript('user'), storage).css, null);
  assert.equal(runScript(cachedThemeScript('tenant'), storage).css, null);
});
