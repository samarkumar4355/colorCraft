/* ==========================================================
   COLORCRAFT
   OPACITY FEATURE

   Responsible For:
   ✓ Listening to the opacity slider input
   ✓ Updating the opacity value label
   ✓ Triggering background re-render on change

   Extracted From:
   app.js — Opacity Engine (lines 236–248)
========================================================== */


/* ==========================================================
   INIT OPACITY SLIDER
========================================================== */

export function initOpacity(onOpacityChange){

    const opacitySlider =
    document.getElementById("opacity-slider");

    const opacityValue =
    document.getElementById("opacity-value");

    if(!opacitySlider || !opacityValue) return;

    opacitySlider.addEventListener("input", ()=>{

        const opacity = opacitySlider.value;

        opacityValue.textContent = `${opacity}%`;

        if(onOpacityChange) onOpacityChange();

    });

}


/* ==========================================================
   GET CURRENT OPACITY VALUE (0–1)
========================================================== */

export function getOpacity(){

    const opacitySlider =
    document.getElementById("opacity-slider");

    if(!opacitySlider) return 0.7;

    return Number(opacitySlider.value) / 100;

}
