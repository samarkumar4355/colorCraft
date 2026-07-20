/* ==========================================================
   EXPORT THEME CARD
========================================================== */

import html2canvas from "html2canvas";

export async function exportThemeCard(

    theme,

    livePreview

){

    /* ==========================================
       SET EXPORT DATE
       Previously ran at module load time (top-level).
       Now runs inside the function — avoids side-effects
       on import and ensures the date is always fresh.
    ========================================== */

    const exportDate =
    document.getElementById("export-date");

    if(exportDate){

        exportDate.textContent =
        new Date().toLocaleDateString(
            "en-IN",
            {
                day:"2-digit",
                month:"short",
                year:"numeric"
            }
        );

    }


    /* ==========================================
       GET EXPORT ELEMENTS
    ========================================== */

    const exportCard =
    document.getElementById("export-card");

    const exportPreview =
    document.getElementById("export-preview");

    const exportBackground =
    document.getElementById("export-background");

    const exportPrimary =
    document.getElementById("export-primary");

    const exportSecondary =
    document.getElementById("export-secondary");

    const exportText =
    document.getElementById("export-text");


    /* ==========================================
       SAFETY CHECK
    ========================================== */

    if(
        !theme ||
        !livePreview ||
        !exportCard
    ){
        return;
    }


    /* ==========================================
       COPY LIVE PREVIEW
    ========================================== */

    exportPreview.innerHTML = "";

    const previewClone =
    livePreview.cloneNode(true);

    exportPreview.appendChild(
        previewClone
    );


    /* ==========================================
       FILL THEME INFORMATION
    ========================================== */

    exportBackground.textContent =
    theme.background;

    exportPrimary.textContent =
    theme.primaryButton;

    exportSecondary.textContent =
    theme.secondaryButton;

    exportText.textContent =
    theme.text;


    /* ==========================================
       SHOW CARD TEMPORARILY
    ========================================== */

    exportCard.style.opacity = "1";

    exportCard.style.zIndex = "9999";


    /* Give browser one frame to render */

    await new Promise((resolve)=>{

        requestAnimationFrame(resolve);

    });


    /* ==========================================
       CREATE IMAGE
    ========================================== */

    const canvas =
    await html2canvas(exportCard,{

        scale:2,

        backgroundColor:"#ffffff"

    });


    /* ==========================================
       HIDE AGAIN
    ========================================== */

    exportCard.style.opacity = "0";

    exportCard.style.zIndex = "-9999";


    /* ==========================================
       DOWNLOAD IMAGE
    ========================================== */

    const image =
    canvas.toDataURL("image/png");

    const link =
    document.createElement("a");

    link.href = image;

    link.download =
    "ColorCraft-Theme-Card.png";

    link.click();

}