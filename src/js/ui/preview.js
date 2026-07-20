/* ==========================================================
   COLORCRAFT
   LIVE PREVIEW UI

   Responsible For:
   ✓ Applying a generated theme object to the live preview DOM

   Note:
   Extracted from app.js generate theme handler (lines 822–877).
   Called by both the generate-theme flow (app.js) and the
   restore-theme flow (features/restoreTheme.js).
========================================================== */


/* ==========================================================
   APPLY THEME TO LIVE PREVIEW
========================================================== */

export function applyThemeToPreview(theme, elements){

    const {
        livePreview,
        previewLogo,
        previewHeading,
        previewText,
        previewPrimaryButton,
        previewSecondaryButton,
        previewCard
    } = elements;


    /* ======================================================
       BACKGROUND + TEXT
    ====================================================== */

    livePreview.style.background =
        theme.background;

    previewLogo.style.color =
        theme.heading;

    previewHeading.style.color =
        theme.heading;

    previewText.style.color =
        theme.text;


    /* ======================================================
       BUTTONS
    ====================================================== */

    previewPrimaryButton.style.background =
        theme.primaryButton;

    previewPrimaryButton.style.color =
        "#FFFFFF";

    previewSecondaryButton.style.background =
        theme.secondaryButton;

    previewSecondaryButton.style.color =
        "#FFFFFF";


    /* ======================================================
       CARD
    ====================================================== */

    previewCard.style.background =
        theme.container;

    previewCard.style.border =
        `1px solid ${theme.border}`;

    previewCard.style.boxShadow =
        theme.boxShadow;

    previewCard.style.color =
        theme.containerText;

    previewCard
        .querySelectorAll("*")
        .forEach((element)=>{

            element.style.color =
                theme.containerText;

        });

}
