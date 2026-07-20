/* ==========================================================
   COLORCRAFT
   COLOR CODES UI

   Responsible For:
   ✓ Updating HEX / RGB / HSL code display labels

   Note:
   Logic extracted from app.js (was inlined in the Color Input
   Engine section). Pure DOM rendering — reads computed values
   from the color converter engine.
========================================================== */

import {
    hexToRgb,
    hexToHsl
} from "../engines/colorConverter.js";


/* ==========================================================
   UPDATE COLOR CODE LABELS
========================================================== */

export function updateColorCodes(hex){

    const hexCode = document.getElementById("hex-code");

    const rgbCode = document.getElementById("rgb-code");

    const hslCode = document.getElementById("hsl-code");

    if(!hexCode || !rgbCode || !hslCode) return;


    const normalizedHex =
        hex.startsWith("#") ? hex : `#${hex}`;

    const rgb = hexToRgb(normalizedHex);

    const hsl = hexToHsl(normalizedHex);


    hexCode.textContent =
        normalizedHex.toUpperCase();

    rgbCode.textContent =
        `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;

    hslCode.textContent =
        `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`;

}
