// ==UserScript==
// @name         Meetup Native Dark Mode
// @namespace    https://github.com/codingismynewgaming/meetup-native-dark-mode
// @version      1.1.0
// @description  Native-feeling dark mode for meetup.com built on Meetup's DS1/DS2 design tokens, with Dark/System/Light menu toggle and no image inversion.
// @author       codingismynewgaming
// @homepageURL  https://github.com/codingismynewgaming/meetup-native-dark-mode
// @supportURL   https://github.com/codingismynewgaming/meetup-native-dark-mode/issues
// @downloadURL  https://raw.githubusercontent.com/codingismynewgaming/meetup-native-dark-mode/main/meetup-native-dark-mode.user.js
// @updateURL    https://raw.githubusercontent.com/codingismynewgaming/meetup-native-dark-mode/main/meetup-native-dark-mode.user.js
// @match        *://*.meetup.com/*
// @run-at       document-start
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @license      MIT
// ==/UserScript==

(function () {
  'use strict';

  const STORAGE_KEY = 'meetup_dark_mode_pref';
  const STYLE_ID = 'meetup-native-dark-mode-style';
  const ATTR_NAME = 'data-meetup-dark';

  const DARK_CSS = `
html[${ATTR_NAME}="on"] {
  color-scheme: dark !important;
  background-color: #111216 !important;
  color: #e8eaf0 !important;
  --scroll-fade-bg: #111216 !important;

  /* --- Meetup DS2 Grey Scale (inverted cleanly for dark UI) --- */
  --background-color: #111216 !important;
  --colors-grey-0: #16181d !important;
  --colors-grey-10: #111216 !important;
  --colors-grey-50: #1b1e25 !important;
  --colors-grey-60: #20232b !important;
  --colors-grey-70: #242831 !important;
  --colors-grey-75: #292d38 !important;
  --colors-grey-100: #303542 !important;
  --colors-grey-150: #3a404f !important;
  --colors-grey-200: #484f60 !important;
  --colors-grey-250: #5c6478 !important;
  --colors-grey-300: #7a8398 !important;
  --colors-grey-400: #959eb3 !important;
  --colors-grey-500: #adb5c7 !important;
  --colors-grey-600: #c3c9d7 !important;
  --colors-grey-700: #d7dce6 !important;
  --colors-grey-800: #e8eaf0 !important;
  --colors-grey-850: #f0f2f6 !important;
  --colors-grey-900: #f5f6fa !important;
  --colors-grey-1000: #ffffff !important;

  /* --- DS2 Opacity Tokens --- */
  --colors-grey-opacity_black_0: rgba(255, 255, 255, 0) !important;
  --colors-grey-opacity_black_3: rgba(255, 255, 255, 0.04) !important;
  --colors-grey-opacity_black_5: rgba(255, 255, 255, 0.07) !important;
  --colors-grey-opacity_black_8: rgba(255, 255, 255, 0.10) !important;
  --colors-grey-opacity_black_10: rgba(255, 255, 255, 0.12) !important;
  --colors-grey-opacity_black_12: rgba(255, 255, 255, 0.14) !important;
  --colors-grey-opacity_black_15: rgba(255, 255, 255, 0.18) !important;
  --colors-grey-opacity_black_20: rgba(255, 255, 255, 0.22) !important;
  --colors-grey-opacity_black_30: rgba(255, 255, 255, 0.32) !important;
  --colors-grey-opacity_black_40: rgba(255, 255, 255, 0.44) !important;
  --colors-grey-opacity_black_50: rgba(255, 255, 255, 0.55) !important;
  --colors-grey-opacity_black_60: rgba(255, 255, 255, 0.68) !important;
  --colors-grey-opacity_black_70: rgba(255, 255, 255, 0.78) !important;
  --colors-grey-opacity_black_80: rgba(255, 255, 255, 0.86) !important;
  --colors-grey-opacity_black_90: rgba(255, 255, 255, 0.92) !important;

  --colors-grey-opacity_50_80: rgba(27, 30, 37, 0.85) !important;
  --colors-grey-opacity_50_70: rgba(27, 30, 37, 0.75) !important;
  --colors-grey-opacity_50_60: rgba(27, 30, 37, 0.65) !important;
  --colors-grey-opacity_50_50: rgba(27, 30, 37, 0.55) !important;
  --colors-grey-opacity_50_30: rgba(27, 30, 37, 0.35) !important;
  --colors-grey-opacity_50_0: rgba(27, 30, 37, 0) !important;

  /* Keep white opacity tokens bright for inverted surfaces, overlays and footer */
  --colors-grey-opacity_white_90: rgba(255, 255, 255, 0.90) !important;
  --colors-grey-opacity_white_80: rgba(255, 255, 255, 0.80) !important;
  --colors-grey-opacity_white_70: rgba(255, 255, 255, 0.72) !important;
  --colors-grey-opacity_white_60: rgba(255, 255, 255, 0.62) !important;
  --colors-grey-opacity_white_50: rgba(255, 255, 255, 0.54) !important;

  /* --- DS2 Subtle Pastel Tints darkened so banners/badges do not glare --- */
  --colors-purple-25: #201a36 !important;
  --colors-purple-50: #2b224a !important;
  --colors-purple-100: #3b2f66 !important;
  --colors-blue-25: #161f36 !important;
  --colors-blue-50: #1d2b4c !important;
  --colors-blue-100: #293c6b !important;
  --colors-magenta-25: #2e1520 !important;
  --colors-magenta-50: #421b2c !important;
  --colors-magenta-100: #5c233b !important;
  --colors-red-25: #2e1616 !important;
  --colors-red-50: #431d1d !important;
  --colors-red-100: #5e2726 !important;
  --colors-green-25: #12261c !important;
  --colors-green-50: #183828 !important;
  --colors-green-100: #214d36 !important;
  --colors-orange-25: #2c1e12 !important;
  --colors-orange-50: #402b18 !important;
  --colors-orange-100: #593b1f !important;

  /* --- Keep white text/icons crisp on colored/dark buttons, badges, toasts, switches --- */
  --color-ds2-button-content-fill-brand-enabled: #ffffff !important;
  --color-ds2-button-content-fill-primary-enabled: #ffffff !important;
  --color-ds2-button-content-fill-facebook-enabled: #ffffff !important;
  --color-ds2-button-content-fill-secondary-enabled: #ddd6fe !important;
  --color-ds2-button-base-fill-apple_pay-enabled: #222630 !important;
  --color-ds2-button-base-fill-apple_pay-hover: #2d3240 !important;
  --color-ds2-button-content-fill-apple_pay-enabled: #ffffff !important;
  --color-ds2-badge-icon-fill-solid_brand-enabled: #ffffff !important;
  --color-ds2-badge-icon-fill-solid_danger-enabled: #ffffff !important;
  --color-ds2-badge-icon-fill-solid_primary-enabled: #ffffff !important;
  --color-ds2-badge-icon-fill-solid_warning-enabled: #ffffff !important;
  --color-ds2-badge-text-fill-solid_brand-enabled: #ffffff !important;
  --color-ds2-badge-text-fill-solid_danger-enabled: #ffffff !important;
  --color-ds2-badge-text-fill-solid_primary-enabled: #ffffff !important;
  --color-ds2-badge-text-fill-solid_success-enabled: #ffffff !important;
  --color-ds2-badge-text-fill-solid_warning-enabled: #ffffff !important;
  --color-ds2-chat_bubble-text_primary-fill-primary-enabled: #ffffff !important;
  --color-ds2-checkbox-icon-fill-brand_primary-enabled: #ffffff !important;
  --color-ds2-checkbox-icon-fill-primary-enabled: #ffffff !important;
  --color-ds2-footer-button-text_primary-primary-enabled: #ffffff !important;
  --color-ds2-icon_button-icon-fill-filled_brand_primary-enabled: #ffffff !important;
  --color-ds2-icon_button-icon-fill-filled_inverted-enabled: #ffffff !important;
  --color-ds2-icon_button-icon-fill-inverted-enabled: #ffffff !important;
  --color-ds2-icon-fill-inverted_primary_white-enabled: #ffffff !important;
  --color-ds2-icon-fill-inverted_primary-enabled: #ffffff !important;
  --color-ds2-switch-thumb-fill-enabled: #ffffff !important;
  --color-ds2-switch-thumb-fill-disabled: #c3c9d7 !important;
  --color-ds2-switch-thumb-fill-selected_disabled: #c3c9d7 !important;
  --color-ds2-text_button-content-fill-filled_inverted-enabled: #ffffff !important;
  --color-ds2-text-fill-inverted_primary_white-enabled: #ffffff !important;
  --color-ds2-text-fill-inverted_primary-enabled: #ffffff !important;
  --color-ds2-toast-icon-fill-shared-enabled: #ffffff !important;
  --color-ds2-toast-text_primary-fill-shared-enabled: #ffffff !important;
  --color-ds2-toast-text_secondary-fill-shared-enabled: #ffffff !important;
  --color-ds2-tooltip-base-fill-enabled: #292d38 !important;
  --color-ds2-tooltip-text_primary-fill-enabled: #f5f6fa !important;
  --color-ds2-tooltip-text_secondary-fill-enabled: #c3c9d7 !important;

  /* --- Brighten brand/link text for readable contrast on dark backgrounds --- */
  --color-ds2-text-fill-brand_primary-enabled: #a997ff !important;
  --color-ds2-text-fill-brand_primary-hover: #c5b8ff !important;
  --color-ds2-text-fill-brand_secondary-enabled: #8aa2ff !important;
  --color-ds2-text-fill-brand_secondary-hover: #adbeff !important;
  --color-ds2-text-fill-brand-enabled: #ff6b93 !important;
  --color-ds2-text-fill-brand-hover: #ff8fae !important;

  /* --- Meetup DS1 Semantic Tokens --- */
  --color-bg-primary: #111216 !important;
  --color-bg-secondary: #181b21 !important;
  --color-bg-tertiary: #22262f !important;
  --color-bg-disabled: #1b1e25 !important;
  --color-bg-highlight: #008fa1 !important;
  --color-bg-highlightSubtle: #122a30 !important;
  --color-bg-negativeSubtle: #2e1616 !important;
  --color-bg-positiveSubtle: #12261c !important;
  --color-bg-warningSubtle: #2c1e12 !important;
  --color-bg-infoSubtle: #161f36 !important;

  --color-fg-primary: #e8eaf0 !important;
  --color-fg-secondary: #b4bccd !important;
  --color-fg-tertiary: #8d96ab !important;
  --color-fg-disabled: #5c6478 !important;
  --color-fg-white: #ffffff !important;
  --color-fg-highlight: #4fd1df !important;
  --color-fg-eyebrow: #d4b995 !important;

  --color-i-primary: #e8eaf0 !important;
  --color-i-secondary: #b4bccd !important;
  --color-i-disabled: #5c6478 !important;
  --color-i-white: #ffffff !important;
  --color-i-highlight: #4fd1df !important;

  --color-b-subtlest: #232732 !important;
  --color-b-subtle: #303542 !important;
  --color-b-strong: #4e5669 !important;
  --color-b-selected: #e8eaf0 !important;
  --color-b-focused: #4fd1df !important;
  --color-b-disabled: #2c313d !important;

  --color-ds-white: #16181d !important;
  --color-ds-neutral50: #1b1e25 !important;
  --color-ds-neutral100: #232732 !important;
  --color-ds-neutral200: #303542 !important;
  --color-ds-neutral300: #484f60 !important;
  --color-ds-neutral500: #8d96ab !important;
  --color-ds-neutral600: #b4bccd !important;
  --color-ds-neutral900: #e8eaf0 !important;
  --color-ds-teal50: #122a30 !important;
  --color-ds-teal100: #16373f !important;
  --color-ds-bronze100: #29231c !important;
  --color-ds-mustard100: #2e2416 !important;
}

/* --- Base Document & Native Controls --- */
html[${ATTR_NAME}="on"] body {
  background-color: #111216 !important;
  color: #e8eaf0 !important;
}

html[${ATTR_NAME}="on"] input,
html[${ATTR_NAME}="on"] textarea,
html[${ATTR_NAME}="on"] select {
  background-color: #1b1e25 !important;
  color: #e8eaf0 !important;
  border-color: #3a404f !important;
}

html[${ATTR_NAME}="on"] input::placeholder,
html[${ATTR_NAME}="on"] textarea::placeholder {
  color: #8d96ab !important;
}

/* --- Compiled DS2 classes that directly reference var(--colors-grey-0) for white text/icons --- */
html[${ATTR_NAME}="on"] .text-ds2-button-content-fill-primary-enabled,
html[${ATTR_NAME}="on"] .text-ds2-button-content-fill-brand-enabled,
html[${ATTR_NAME}="on"] .text-ds2-button-content-fill-facebook-enabled,
html[${ATTR_NAME}="on"] .text-ds2-button-content-fill-apple_pay-enabled,
html[${ATTR_NAME}="on"] .text-ds2-chat_bubble-text_primary-fill-primary-enabled,
html[${ATTR_NAME}="on"] .text-ds2-checkbox-icon-fill-primary-enabled,
html[${ATTR_NAME}="on"] .text-ds2-chip-content-fill-brand_primary-selected,
html[${ATTR_NAME}="on"] .aria-pressed\\:text-ds2-chip-content-fill-brand_primary_filled-selected[aria-pressed="true"],
html[${ATTR_NAME}="on"] .text-ds2-footer-button-text_primary-primary-enabled,
html[${ATTR_NAME}="on"] .text-ds2-icon_button-icon-fill-filled_brand_primary-enabled,
html[${ATTR_NAME}="on"] .text-ds2-icon_button-icon-fill-filled_inverted-enabled,
html[${ATTR_NAME}="on"] .text-ds2-icon_button-icon-fill-inverted-enabled,
html[${ATTR_NAME}="on"] .text-ds2-icon-fill-inverted_primary-enabled,
html[${ATTR_NAME}="on"] .text-ds2-text_button-content-fill-filled_inverted-enabled,
html[${ATTR_NAME}="on"] .text-ds2-text-fill-inverted_primary_white-enabled,
html[${ATTR_NAME}="on"] .text-ds2-text-fill-inverted_primary-enabled,
html[${ATTR_NAME}="on"] .text-ds2-toast-text_primary-fill-shared-enabled,
html[${ATTR_NAME}="on"] .text-ds2-toast-text_secondary-fill-shared-enabled,
html[${ATTR_NAME}="on"] .text-ds2-badge-text-fill-solid_warning-enabled,
html[${ATTR_NAME}="on"] .text-ds2-badge-icon-fill-solid_warning-enabled,
html[${ATTR_NAME}="on"] [class*="text-ds2-button-content-fill-primary"],
html[${ATTR_NAME}="on"] [class*="text-ds2-button-content-fill-brand"],
html[${ATTR_NAME}="on"] [class*="text-ds2-badge-text-fill-solid_"],
html[${ATTR_NAME}="on"] [class*="text-ds2-badge-icon-fill-solid_"],
html[${ATTR_NAME}="on"] [class*="text-ds2-toast-text_"] {
  color: #ffffff !important;
}

html[${ATTR_NAME}="on"] .fill-ds2-icon_button-icon-fill-filled_brand_primary-enabled {
  fill: #ffffff !important;
}

html[${ATTR_NAME}="on"] .\\[\\&_svg\\]\\:stroke-ds2-badge-base-fill-inverted_secondary-enabled svg {
  stroke: #ffffff !important;
}

/* Keep already-dark inverted surfaces dark so white inverted text stays readable */
html[${ATTR_NAME}="on"] .bg-ds2-surface-fill-inverted_primary-enabled {
  background-color: #0e1014 !important;
}

html[${ATTR_NAME}="on"] .bg-ds2-surface-fill-inverted_secondary-enabled {
  background-color: #1c1f27 !important;
}

html[${ATTR_NAME}="on"] .border-ds2-surface-stroke-inverted_secondary-enabled {
  border-color: #323846 !important;
}

html[${ATTR_NAME}="on"] .hover\\:border-ds2-surface-stroke-inverted_secondary-hover:hover {
  border-color: #4a5266 !important;
}

/* Give dark primary pill buttons a subtle highlight edge on dark backgrounds */
html[${ATTR_NAME}="on"] .bg-ds2-button-base-fill-primary-enabled {
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.16), 0 0 0 1px rgba(255, 255, 255, 0.14) !important;
}

/* --- Darken DS2 white/pastel gradient utilities --- */
html[${ATTR_NAME}="on"] .bg-ds2-bottom-sheet-footer-base-fill-enabled {
  background-image: linear-gradient(180deg, rgba(22, 24, 29, 0) 0, #16181d 10%, #16181d) !important;
}

html[${ATTR_NAME}="on"] .bg-ds2-input-fade-fill-enabled {
  background-image: linear-gradient(180deg, rgba(27, 30, 37, 0), #1b1e25 50%) !important;
}

html[${ATTR_NAME}="on"] .before\\:bg-ds2-button-base-fill-secondary-hover:before {
  background-image: linear-gradient(180deg, #2b224a, #362a5c) !important;
}

html[${ATTR_NAME}="on"] .after\\:bg-ds2-button-base-fill-secondary-pressed:after {
  background-image: linear-gradient(180deg, #332859, #3f316d) !important;
}

/* --- Tailwind Utility Fallbacks (hardcoded light RGB classes) --- */
html[${ATTR_NAME}="on"] .bg-white,
html[${ATTR_NAME}="on"] .md\\:bg-white,
html[${ATTR_NAME}="on"] .xs\\:bg-white,
html[${ATTR_NAME}="on"] .bg-ds-white {
  background-color: #16181d !important;
}

html[${ATTR_NAME}="on"] .bg-white\\/95,
html[${ATTR_NAME}="on"] .bg-white\\/90,
html[${ATTR_NAME}="on"] .bg-white\\/80,
html[${ATTR_NAME}="on"] .bg-white\\/70,
html[${ATTR_NAME}="on"] .hover\\:bg-white\\/90:hover {
  background-color: rgba(22, 24, 29, 0.88) !important;
}

html[${ATTR_NAME}="on"] .bg-gray-50,
html[${ATTR_NAME}="on"] .bg-slate-50,
html[${ATTR_NAME}="on"] .bg-neutral-50,
html[${ATTR_NAME}="on"] .bg-ds-neutral50,
html[${ATTR_NAME}="on"] .bg-gray1,
html[${ATTR_NAME}="on"] .sm\\:bg-gray1,
html[${ATTR_NAME}="on"] .bg-\\[\\#f0f3f5\\],
html[${ATTR_NAME}="on"] .bg-\\[\\#f1f0ec\\],
html[${ATTR_NAME}="on"] .bg-\\[\\#f5f5f5\\] {
  background-color: #1b1e25 !important;
}

html[${ATTR_NAME}="on"] .bg-gray-100,
html[${ATTR_NAME}="on"] .bg-slate-100,
html[${ATTR_NAME}="on"] .bg-neutral-100,
html[${ATTR_NAME}="on"] .bg-ds-neutral100,
html[${ATTR_NAME}="on"] .bg-gray2 {
  background-color: #22262f !important;
}

html[${ATTR_NAME}="on"] .bg-gray-200,
html[${ATTR_NAME}="on"] .bg-slate-200,
html[${ATTR_NAME}="on"] .bg-neutral-200,
html[${ATTR_NAME}="on"] .bg-ds-neutral200,
html[${ATTR_NAME}="on"] .active\\:bg-\\[\\#e7e8ea\\]:active {
  background-color: #2c313d !important;
}

/* Pastel promo / highlight surfaces */
html[${ATTR_NAME}="on"] .bg-\\[\\#eae4f8\\] {
  background-color: #261f3d !important;
  background-blend-mode: multiply !important;
}

html[${ATTR_NAME}="on"] .bg-\\[\\#E8F8FA\\],
html[${ATTR_NAME}="on"] .bg-\\[\\#E9F5F6\\],
html[${ATTR_NAME}="on"] .bg-ds-teal50,
html[${ATTR_NAME}="on"] .bg-ds-teal100,
html[${ATTR_NAME}="on"] .bg-highlight,
html[${ATTR_NAME}="on"] .bg-lightBlue,
html[${ATTR_NAME}="on"] .bg-textBgLightBlue {
  background-color: #122a30 !important;
}

html[${ATTR_NAME}="on"] .bg-\\[\\#FEF3F3\\],
html[${ATTR_NAME}="on"] .bg-\\[\\#ffe6ec\\],
html[${ATTR_NAME}="on"] .bg-alertBg {
  background-color: #2e161d !important;
}

html[${ATTR_NAME}="on"] .bg-ds-bronze100,
html[${ATTR_NAME}="on"] .bg-ds-mustard100,
html[${ATTR_NAME}="on"] .bg-\\[\\#f6eae0\\],
html[${ATTR_NAME}="on"] .bg-date3,
html[${ATTR_NAME}="on"] .bg-sand,
html[${ATTR_NAME}="on"] .md\\:bg-sand {
  background-color: #29231c !important;
}

html[${ATTR_NAME}="on"] .hover\\:bg-gray-50:hover,
html[${ATTR_NAME}="on"] .hover\\:bg-gray-100:hover,
html[${ATTR_NAME}="on"] .hover\\:bg-ds-neutral50:hover,
html[${ATTR_NAME}="on"] .hover\\:bg-ds-neutral100:hover,
html[${ATTR_NAME}="on"] .hover\\:bg-gray1:hover,
html[${ATTR_NAME}="on"] .hover\\:bg-gray2:hover {
  background-color: #292d38 !important;
}

html[${ATTR_NAME}="on"] .text-black,
html[${ATTR_NAME}="on"] .md\\:text-black,
html[${ATTR_NAME}="on"] .text-gray-900,
html[${ATTR_NAME}="on"] .text-gray-800,
html[${ATTR_NAME}="on"] .text-slate-900,
html[${ATTR_NAME}="on"] .text-neutral-900,
html[${ATTR_NAME}="on"] .text-ds-black,
html[${ATTR_NAME}="on"] .text-ds-neutral900,
html[${ATTR_NAME}="on"] .hover\\:text-ds-neutral900:hover,
html[${ATTR_NAME}="on"] .text-gray7,
html[${ATTR_NAME}="on"] .hover\\:text-gray7:hover,
html[${ATTR_NAME}="on"] .text-\\[\\#121213\\],
html[${ATTR_NAME}="on"] .text-\\[\\#171717\\] {
  color: #e8eaf0 !important;
}

html[${ATTR_NAME}="on"] .text-gray-700,
html[${ATTR_NAME}="on"] .text-gray-600,
html[${ATTR_NAME}="on"] .text-slate-700,
html[${ATTR_NAME}="on"] .text-slate-600,
html[${ATTR_NAME}="on"] .text-ds-neutral600,
html[${ATTR_NAME}="on"] .text-gray6,
html[${ATTR_NAME}="on"] .text-\\[\\#3c3c3c\\] {
  color: #b4bccd !important;
}

html[${ATTR_NAME}="on"] .text-gray-500,
html[${ATTR_NAME}="on"] .text-slate-500,
html[${ATTR_NAME}="on"] .text-ds-neutral500 {
  color: #8d96ab !important;
}

html[${ATTR_NAME}="on"] .text-viridian,
html[${ATTR_NAME}="on"] .text-ds-teal,
html[${ATTR_NAME}="on"] .text-ds-teal500,
html[${ATTR_NAME}="on"] .text-ds-teal600 {
  color: #4fd1df !important;
}

html[${ATTR_NAME}="on"] .border-gray-100,
html[${ATTR_NAME}="on"] .border-gray-200,
html[${ATTR_NAME}="on"] .border-gray-300,
html[${ATTR_NAME}="on"] .border-slate-200,
html[${ATTR_NAME}="on"] .border-ds-neutral100,
html[${ATTR_NAME}="on"] .border-ds-neutral200,
html[${ATTR_NAME}="on"] .border-gray2,
html[${ATTR_NAME}="on"] .border-gray3 {
  border-color: #303542 !important;
}

html[${ATTR_NAME}="on"] .divide-gray-100 > :not([hidden]) ~ :not([hidden]),
html[${ATTR_NAME}="on"] .divide-gray-200 > :not([hidden]) ~ :not([hidden]) {
  border-color: #303542 !important;
}

/* --- Darken textured / pastel promo banners detected at runtime --- */
html[${ATTR_NAME}="on"] [data-meetup-dark-banner="bg"] {
  background-color: #251f3c !important;
  background-blend-mode: multiply !important;
  border: 1px solid #3c3262 !important;
}

html[${ATTR_NAME}="on"] [data-meetup-dark-banner="img"] {
  filter: brightness(0.26) contrast(1.08) saturate(1.25) !important;
}

html[${ATTR_NAME}="on"] [data-meetup-dark-banner="surface"] {
  background-color: #251f3c !important;
  border-color: #3c3262 !important;
}

/* --- Header, Footer, Cards & Sticky Bars --- */
html[${ATTR_NAME}="on"] header,
html[${ATTR_NAME}="on"] [data-testid="top-nav"] {
  background-color: #16181d !important;
  border-color: #2b303c !important;
}

/* Footer is natively dark on Meetup: restore original white-on-dark tokens inside it */
html[${ATTR_NAME}="on"] footer {
  --colors-grey-0: #ffffff !important;
  --colors-grey-600: #464c5c !important;
  --colors-grey-700: #303542 !important;
  --colors-grey-800: #1b1e25 !important;
  --colors-grey-1000: #0d0f13 !important;
  background-color: #0d0f13 !important;
  border-color: #262a35 !important;
  color: #e8eaf0 !important;
}

html[${ATTR_NAME}="on"] [class*="shadow"] {
  --tw-shadow-color: rgba(0, 0, 0, 0.55) !important;
}

/* --- Keep regular photos and media untouched --- */
html[${ATTR_NAME}="on"] img:not([data-meetup-dark-banner="img"]),
html[${ATTR_NAME}="on"] picture,
html[${ATTR_NAME}="on"] video {
  filter: none;
}
`;

  function getPref() {
    try {
      return typeof GM_getValue === 'function' ? GM_getValue(STORAGE_KEY, 'dark') : 'dark';
    } catch {
      return 'dark';
    }
  }

  function setPref(value) {
    try {
      if (typeof GM_setValue === 'function') GM_setValue(STORAGE_KEY, value);
    } catch {
      // ignore storage failure
    }
  }

  function shouldBeDark(pref) {
    if (pref === 'dark') return true;
    if (pref === 'light') return false;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  function ensureStyle() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = DARK_CSS;
    (document.head || document.documentElement).appendChild(style);
  }

  function isLightRgb(colorStr) {
    const m = colorStr && colorStr.match(/rgba?\(\s*(\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\s*\)/);
    if (!m) return false;
    const alpha = m[4] === undefined ? 1 : parseFloat(m[4]);
    if (alpha < 0.25) return false;
    const r = Number(m[1]);
    const g = Number(m[2]);
    const b = Number(m[3]);
    const luminance = 0.299 * r + 0.587 * g + 0.114 * b;
    return luminance > 195;
  }

  function fixLightPromoBanners() {
    if (document.documentElement.getAttribute(ATTR_NAME) !== 'on' || !document.body) return;

    // 1. Containers with inline background-image (like pastel paper-textured CTA banners)
    document.querySelectorAll('[style*="background-image"], [style*="background:"], [class*="banner"]').forEach((el) => {
      if (el.dataset.meetupDarkBanner) return;
      const rect = el.getBoundingClientRect();
      if (rect.width < 280 || rect.height < 48 || rect.height > 420) return;
      if (!el.textContent || el.textContent.trim().length < 10) return;
      const cs = getComputedStyle(el);
      if (cs.backgroundImage && cs.backgroundImage !== 'none' && cs.backgroundImage.includes('url(')) {
        el.dataset.meetupDarkBanner = 'bg';
      } else if (isLightRgb(cs.backgroundColor)) {
        el.dataset.meetupDarkBanner = 'surface';
      }
    });

    // 2. Decorative full-bleed background <img> behind text/CTA inside wide promo banners
    document.querySelectorAll('main img, section img, [role="region"] img').forEach((img) => {
      if (img.dataset.meetupDarkBanner) return;
      const cs = getComputedStyle(img);
      if (cs.position !== 'absolute') return;
      const parent = img.parentElement;
      if (!parent) return;
      const pRect = parent.getBoundingClientRect();
      const iRect = img.getBoundingClientRect();
      const isWideBanner = pRect.width >= 360 && pRect.height >= 64 && pRect.height <= 320 && (pRect.width / Math.max(1, pRect.height)) >= 2.2;
      const coversParent = iRect.width >= pRect.width * 0.85 && iRect.height >= pRect.height * 0.85;
      const hasActionOrText = parent.textContent && parent.textContent.trim().length >= 15 && parent.querySelector('a, button');
      if (isWideBanner && coversParent && hasActionOrText) {
        img.dataset.meetupDarkBanner = 'img';
      }
    });
  }

  let bannerTimer = null;
  function scheduleBannerFix() {
    if (bannerTimer) return;
    bannerTimer = setTimeout(() => {
      bannerTimer = null;
      fixLightPromoBanners();
    }, 150);
  }

  function applyTheme() {
    ensureStyle();
    const dark = shouldBeDark(getPref());
    document.documentElement.setAttribute(ATTR_NAME, dark ? 'on' : 'off');
    if (dark) scheduleBannerFix();
  }

  applyTheme();

  const observer = new MutationObserver(() => {
    if (!document.getElementById(STYLE_ID)) {
      ensureStyle();
    }
    if (document.documentElement.getAttribute(ATTR_NAME) === 'on') {
      scheduleBannerFix();
    }
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });

  window.addEventListener('DOMContentLoaded', () => fixLightPromoBanners(), { once: true });
  window.addEventListener('load', () => fixLightPromoBanners(), { once: true });

  if (window.matchMedia) {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    mq.addEventListener?.('change', () => {
      if (getPref() === 'auto') applyTheme();
    });
  }

  if (typeof GM_registerMenuCommand === 'function') {
    const pref = getPref();
    const labels = {
      dark: 'Mode: Dark (always) -> switch to System',
      auto: 'Mode: System (auto) -> switch to Light',
      light: 'Mode: Light (off) -> switch to Dark',
    };
    const next = { dark: 'auto', auto: 'light', light: 'dark' };
    GM_registerMenuCommand(labels[pref] || labels.dark, () => {
      setPref(next[pref] || 'dark');
      applyTheme();
      location.reload();
    });
  }
})();
