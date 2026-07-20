/* ==========================================================
   COLORCRAFT
   CSS VARIABLE GENERATOR

   Responsible For:
   ✓ Generating :root CSS variable blocks from a theme object

   Used By:
   ✓ features/exportCss.js
   ✓ features/copyCssVariables.js

   Note:
   This function was previously duplicated in both of those
   files. It now lives here as the single source of truth.
========================================================== */


export function generateCssVariables(theme){

    return `:root{

    --background:${theme.background};

    --container:${theme.container};

    --text:${theme.text};

    --heading:${theme.heading};

    --primary-button:${theme.primaryButton};

    --secondary-button:${theme.secondaryButton};

    --border:${theme.border};

    --box-shadow:${theme.boxShadow};

}`;

}
