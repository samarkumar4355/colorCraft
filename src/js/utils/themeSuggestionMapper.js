/* ==========================================================
   COLORCRAFT
   THEME SUGGESTION MAPPER

   Responsible For:
   ✓ Mapping a theme object into a flat array of suggestion items

   Note:
   This is a pure data transformation — zero DOM access.
   Previously in ui/themeSuggestion.js (wrong layer).
   Moved to utils/ since it has no rendering responsibilities.
========================================================== */


export function createThemeSuggestion(theme){

    return [

        {
            label: "Background",
            value: theme.background
        },

        {
            label: "Container",
            value: theme.container
        },

        {
            label: "Text",
            value: theme.text
        },

        {
            label: "Heading",
            value: theme.heading
        },

        {
            label: "Primary Button",
            value: theme.primaryButton
        },

        {
            label: "Secondary Button",
            value: theme.secondaryButton
        },

        {
            label: "Border",
            value: theme.border
        },

        {
            label: "Box Shadow",
            value: theme.boxShadow
        }

    ];

}
