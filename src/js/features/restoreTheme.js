/* ==========================================================
   COLORCRAFT
   RESTORE THEME ENGINE

   Responsible For:
   ✓ Applying a saved theme from history/favorites back to
     the live preview and theme suggestion cards

   Changes From Original:
   • Now accepts a previewElements object instead of 8
     individual DOM element parameters (cleaner signature)
   • Delegates DOM updates to ui/preview.js (applyThemeToPreview)
   • createThemeSuggestion still imported via ui/themeSuggestion.js
     (which re-exports from utils/themeSuggestionMapper.js)
========================================================== */

import {
    createThemeSuggestion
} from "../ui/themeSuggestion.js";

import {
    renderThemeSuggestions
} from "../ui/themeSuggestionCards.js";

import {
    applyThemeToPreview
} from "../ui/preview.js";


export function restoreTheme(

    theme,

    previewElements,

    themeSuggestionContainer

){

    /* ======================================================
       LIVE PREVIEW
    ====================================================== */

    applyThemeToPreview(theme, previewElements);


    /* ======================================================
       THEME SUGGESTION CARDS
    ====================================================== */

    const suggestions =
    createThemeSuggestion(theme);

    renderThemeSuggestions(

        themeSuggestionContainer,

        suggestions

    );

}