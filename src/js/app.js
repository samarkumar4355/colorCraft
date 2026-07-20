/* 
   COLORCRAFT
   app.js — Application Entry Point

   Responsibilities:
    Initialize all feature modules
    Register top-level event listeners
    Connect modules together
    Orchestrate the theme generation workflow

   Does NOT contain:
    Business logic (→ engines/)
    DOM rendering (→ ui/)
    Feature workflows (→ features/)
    Inline algorithms
 */

/* 
   ENGINE IMPORTS
 */

import { hexToRgb, hexToHsl } from './engines/colorConverter.js';

import { getReadableTextColor, blendColors } from './engines/contrastEngine.js';

import { generateTheme } from './engines/themeEngine.js';

import { generateSurfaceColor } from './engines/surfaceEngine.js';

/* 
   FEATURE IMPORTS
 */

import { initColorPicker } from './features/colorPicker.js';

import { initOpacity, getOpacity } from './features/opacity.js';

import { initGradient, getCurrentBackground, renderBackground } from './features/gradient.js';

import { initClipboard } from './features/clipboard.js';

import { initHistorySearch } from './features/history.js';

import { saveTheme, getThemeHistory } from './features/historyEngine.js';

import { getFavorites } from './features/favoriteEngine.js';

import { exportCss } from './features/exportCss.js';

import { exportJson } from './features/exportJson.js';

import { copyCssVariables } from './features/copyCssVariables.js';

import { downloadPreview } from './features/downloadPreview.js';

import { exportThemeCard } from './features/exportThemeCard.js';

import { restoreTheme } from './features/restoreTheme.js';

/* 
   UI IMPORTS
 */

import { renderHistory } from './ui/historyCards.js';

import { renderFavorites } from './ui/favoriteCards.js';

import { renderThemeSuggestions } from './ui/themeSuggestionCards.js';

import { showToast } from './ui/toast.js';

import { applyThemeToPreview } from './ui/preview.js';

/* 
   UTILS IMPORTS
 */

import { createThemeSuggestion } from './utils/themeSuggestionMapper.js';

/* 
   APPLICATION STATE
 */

let currentTheme = null;

/* 
   THEME TOGGLE
 */

const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

if (themeToggle) {
  const savedTheme = localStorage.getItem('theme') || 'light';

  body.dataset.theme = savedTheme;

  themeToggle.textContent = savedTheme === 'dark' ? '☀️' : '🌙';

  themeToggle.addEventListener('click', () => {
    const newTheme = body.dataset.theme === 'light' ? 'dark' : 'light';

    body.dataset.theme = newTheme;

    themeToggle.textContent = newTheme === 'dark' ? '☀️' : '🌙';

    localStorage.setItem('theme', newTheme);
  });
}

/* 
   DOM ELEMENT REFERENCES
 */

const generateThemeButton = document.getElementById('generate-theme-btn');

const exportCssButton = document.getElementById('export-css-btn');

const exportJsonButton = document.getElementById('export-json-btn');

const livePreview = document.getElementById('live-preview');

const previewLogo = document.getElementById('preview-logo');

const previewHeading = document.getElementById('preview-heading');

const previewText = document.getElementById('preview-text');

const previewPrimaryButton = document.getElementById('preview-primary-btn');

const previewSecondaryButton = document.getElementById('preview-secondary-btn');

const previewCard = document.getElementById('preview-card');

const themeSuggestionContainer = document.getElementById('theme-suggestion-container');

const copyCssButton = document.getElementById('copy-css-btn');

const historyContainer = document.getElementById('history-container');

const favoriteContainer = document.getElementById('favorite-container');

const downloadPreviewButton = document.getElementById('download-preview-btn');

const exportThemeCardButton = document.getElementById('export-theme-card-btn');

/* 
   PREVIEW ELEMENTS MAP
 */

const previewElements = {
  livePreview,
  previewLogo,
  previewHeading,
  previewText,
  previewPrimaryButton,
  previewSecondaryButton,
  previewCard,
};

/* 
   RESTORE SELECTED THEME
   Used by history and favorites as the onSelect callback.
 */

function restoreSelectedTheme(theme) {
  restoreTheme(theme, previewElements, themeSuggestionContainer);

  currentTheme = theme;
}

/* 
   INITIALIZE FEATURE MODULES
 */

initGradient();

initColorPicker();

initOpacity(() => renderBackground());

initClipboard();

initHistorySearch(historyContainer, favoriteContainer, restoreSelectedTheme);

/* 
   GENERATE THEME ENGINE
 */

if (generateThemeButton && livePreview) {
  generateThemeButton.addEventListener('click', () => {
    const background = getCurrentBackground();

    livePreview.style.background = background;

    const hexInput = document.getElementById('background-color');

    const firstColor = hexInput.value.trim();

    const selectedRgb = hexToRgb(firstColor);

    const opacity = getOpacity();

    /* Detect actual preview surface color */

    const parentBackground = getComputedStyle(livePreview.parentElement).backgroundColor;

    const rgbMatch = parentBackground.match(/\d+/g);

    const baseBackground = rgbMatch
      ? {
          r: Number(rgbMatch[0]),
          g: Number(rgbMatch[1]),
          b: Number(rgbMatch[2]),
        }
      : {
          r: 255,
          g: 255,
          b: 255,
        };

    /* Calculate actual visible color */

    const visibleBackgroundRgb = blendColors(selectedRgb, baseBackground, opacity);

    const surfaceRgb = generateSurfaceColor(visibleBackgroundRgb);

    previewCard.style.backgroundColor = `rgb(
            ${surfaceRgb.r},
            ${surfaceRgb.g},
            ${surfaceRgb.b}
        )`;

    const surfaceTextColor = getReadableTextColor(surfaceRgb);

    previewCard.style.color = surfaceTextColor;

    console.log(surfaceRgb);

    /* Calculate readable text */

    const readableTextColor = getReadableTextColor(visibleBackgroundRgb);

    const baseHsl = hexToHsl(firstColor);

    const generatedTheme = generateTheme(background, readableTextColor, baseHsl);

    currentTheme = generatedTheme;

    saveTheme(generatedTheme);

    const history = getThemeHistory();

    renderHistory(
      historyContainer,

      history,

      restoreSelectedTheme,

      () => {
        renderFavorites(
          favoriteContainer,

          getFavorites(),

          restoreSelectedTheme
        );
      }
    );

    renderFavorites(
      favoriteContainer,

      getFavorites(),

      restoreSelectedTheme
    );

    /* 
            CREATE THEME SUGGESTIONS
           */

    const suggestions = createThemeSuggestion(generatedTheme);

    /* 
        RENDER THEME CARDS
         */

    renderThemeSuggestions(themeSuggestionContainer, suggestions);

    console.log('Generated Theme:', generatedTheme);

    /* 
            APPLY GENERATED THEME TO LIVE PREVIEW
             */

    applyThemeToPreview(generatedTheme, previewElements);

    showToast('✅ Theme Generated Successfully');
  });
}

/* 
   EXPORT BUTTONS
 */

if (exportCssButton) {
  exportCssButton.addEventListener('click', () => {
    if (currentTheme) {
      exportCss(currentTheme);

      showToast('📄 CSS Exported', 'success');
    }
  });
}

if (exportJsonButton) {
  exportJsonButton.addEventListener('click', () => {
    if (currentTheme) {
      exportJson(currentTheme);

      showToast('📦 JSON Exported', 'success');
    }
  });
}

if (downloadPreviewButton) {
  downloadPreviewButton.addEventListener(
    'click',

    async () => {
      await downloadPreview(livePreview);
    }
  );
}

if (exportThemeCardButton) {
  exportThemeCardButton.addEventListener(
    'click',

    async () => {
      await exportThemeCard(
        currentTheme,

        livePreview
      );
    }
  );
}

copyCssButton.addEventListener(
  'click',

  async () => {
    if (!currentTheme) {
      return;
    }

    await copyCssVariables(currentTheme);

    copyCssButton.textContent = 'Copied!';

    setTimeout(() => {
      copyCssButton.textContent = 'Copy CSS Variables';
    }, 1500);
  }
);

/* 
   INITIAL RENDERS
 */

renderHistory(
  historyContainer,

  getThemeHistory(),

  restoreSelectedTheme
);

renderFavorites(
  favoriteContainer,

  getFavorites(),

  restoreSelectedTheme
);
