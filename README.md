# Meetup Native Dark Mode

A lightweight userscript that brings a clean, native-feeling dark mode to [meetup.com](https://www.meetup.com/) by remapping Meetup's own DS1/DS2 CSS design tokens instead of inverting the page.

## Install

1. Install a userscript manager such as [Violentmonkey](https://violentmonkey.github.io/) (recommended) or [Tampermonkey](https://www.tampermonkey.net/).
2. Click here to install the script directly:
   **[Install Meetup Native Dark Mode (`meetup-native-dark-mode.user.js`)](https://raw.githubusercontent.com/codingismynewgaming/meetup-native-dark-mode/main/meetup-native-dark-mode.user.js)**
3. Confirm the installation in your userscript manager and reload `meetup.com`.

Updates are pulled automatically from this repository via `@updateURL` and `@downloadURL`.

## Features

- **Token-based theming:** Overrides Meetup's DS1 and DS2 CSS variables (`--colors-grey-*`, `--color-bg-*`, `--color-fg-*`, `--color-b-*`) plus hardcoded Tailwind utility classes.
- **No white flash:** Injects styles at `document-start` and persists across Next.js hydration and client-side navigation.
- **Photos stay untouched:** No global CSS `filter: invert()` hack. Event photos, avatars, and videos keep their original colors.
- **Readable buttons, banners, and footer:** Preserves crisp white text on dark/brand buttons, darkens bright pastel promo banners, and keeps Meetup's natively dark footer intact.
- **Mode toggle:** Switch between **Dark (always)**, **System (auto)**, and **Light (off)** from the Violentmonkey/Tampermonkey extension menu.
- **Zero tracking:** No external network requests, no analytics, single self-contained file.

## Switching Modes

Click the Violentmonkey (or Tampermonkey) icon while on `meetup.com` and select the mode entry under **Meetup Native Dark Mode**:

- `Dark (always)` (default)
- `System (auto)` (follows `prefers-color-scheme`)
- `Light (off)`

## Browser Compatibility

- Firefox (Violentmonkey, Tampermonkey)
- Chrome / Edge / Brave (Violentmonkey, Tampermonkey)

## Optional: Publish on Greasy Fork with Auto-Sync

1. Sign in at [greasyfork.org](https://greasyfork.org/) and open **Account -> Post a script**.
2. Choose **Import from URL** and paste:
   `https://raw.githubusercontent.com/codingismynewgaming/meetup-native-dark-mode/main/meetup-native-dark-mode.user.js`
3. Enable automatic sync (or connect a GitHub webhook) so Greasy Fork updates whenever you push a new version here.

## Reporting Contrast Issues

Meetup updates its frontend regularly. If a page, banner, or button has broken contrast, open an [issue](https://github.com/codingismynewgaming/meetup-native-dark-mode/issues) with the page URL and a screenshot.

## License

[MIT](LICENSE)
