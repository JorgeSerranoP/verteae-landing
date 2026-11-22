import { THEME_COLOR, THEME_STORAGE_KEY } from '@/consts';
import { themeToggle } from '@/data/copy';
import { $ } from '@/scripts/dom';
import { prefersReducedMotion } from '@/scripts/motion';

export type Theme = 'light' | 'dark';

const DARK_QUERY = '(prefers-color-scheme: dark)';

function isTheme(value: string | null): value is Theme {
  return value === 'light' || value === 'dark';
}

function getStoredTheme(): Theme | null {
  const stored = localStorage.getItem(THEME_STORAGE_KEY);
  return isTheme(stored) ? stored : null;
}

function systemPrefersDark(): boolean {
  return window.matchMedia(DARK_QUERY).matches;
}

export function resolveTheme(): Theme {
  return getStoredTheme() ?? (systemPrefersDark() ? 'dark' : 'light');
}

function setThemeColor(theme: Theme) {
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', THEME_COLOR[theme]);
}

function syncToggle(theme: Theme) {
  const button = $<HTMLButtonElement>('[data-theme-toggle]');
  if (!button) return;

  const isDark = theme === 'dark';
  button.setAttribute('aria-label', isDark ? themeToggle.toLight : themeToggle.toDark);
  button.setAttribute('aria-pressed', isDark ? 'true' : 'false');
}

export function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle('dark', theme === 'dark');
  setThemeColor(theme);
  syncToggle(theme);
  document.dispatchEvent(new CustomEvent('verteae:theme', { detail: { theme } }));
}

function persistTheme(theme: Theme) {
  localStorage.setItem(THEME_STORAGE_KEY, theme);
  applyTheme(theme);
}

let themeTransition: ViewTransition | undefined;

function persistThemeWithTransition(theme: Theme) {
  if (themeTransition) return;

  const root = document.documentElement;
  const doChange = () => persistTheme(theme);

  if (!document.startViewTransition || prefersReducedMotion()) {
    doChange();
    return;
  }

  const transitionClass =
    theme === 'dark' ? 'theme-transition-to-dark' : 'theme-transition-to-light';
  root.classList.remove('theme-transition-to-dark', 'theme-transition-to-light');
  root.classList.add(transitionClass);

  themeTransition = document.startViewTransition(doChange);
  void themeTransition.finished.finally(() => {
    root.classList.remove(transitionClass);
    themeTransition = undefined;
  });
}

let mediaQuery: MediaQueryList | undefined;
let onSystemChange: ((event: MediaQueryListEvent) => void) | undefined;

function stopFollowingSystem() {
  if (!mediaQuery || !onSystemChange) return;
  mediaQuery.removeEventListener('change', onSystemChange);
  mediaQuery = undefined;
  onSystemChange = undefined;
}

function followSystem() {
  mediaQuery = window.matchMedia(DARK_QUERY);
  onSystemChange = (event) => {
    if (getStoredTheme()) {
      stopFollowingSystem();
      return;
    }
    applyTheme(event.matches ? 'dark' : 'light');
  };
  mediaQuery.addEventListener('change', onSystemChange);
}

export function initThemeToggle() {
  applyTheme(resolveTheme());
  if (!getStoredTheme()) followSystem();

  $('[data-theme-toggle]')?.addEventListener('click', () => {
    stopFollowingSystem();
    persistThemeWithTransition(
      document.documentElement.classList.contains('dark') ? 'light' : 'dark',
    );
  });
}
