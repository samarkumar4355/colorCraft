/* ==========================================================
   COLORCRAFT
   COLOR PICKER FEATURE

   Responsible For:
   ✓ Syncing hex text input ↔ native color picker
   ✓ Triggering color code UI updates on change
   ✓ Triggering background preview updates on change

   Extracted From:
   app.js — Color Input Engine (lines 138–209)
========================================================== */

/* G3 — Feature */
import {
    updateCurrentBackground
} from "./gradient.js";

/* G4 — UI */
import {
    updateColorCodes
} from "../ui/controls.js";

/* G5 — Utils */
import {
    isValidHex
} from "../utils/colorValidator.js";


/* ==========================================================
   INIT COLOR PICKER
========================================================== */

export function initColorPicker(){

    const hexInput =
    document.getElementById("background-color");

    const pickerButton =
    document.getElementById("color-picker-btn");

    const nativePicker =
    document.getElementById("native-picker");

    if(!hexInput || !pickerButton || !nativePicker) return;


    pickerButton.addEventListener("click", ()=>{

        nativePicker.click();

    });


    nativePicker.addEventListener("input", ()=>{

        const color = nativePicker.value.toUpperCase();

        hexInput.value = color;

        updateColorCodes(color);

        updateCurrentBackground();

    });


    hexInput.addEventListener("input", ()=>{

        const color = hexInput.value.trim();

        if(isValidHex(color)){

            nativePicker.value = color;

            updateColorCodes(color);

            updateCurrentBackground();

        }

    });


    /* Initial render */

    updateColorCodes(hexInput.value || "#2563EB");

    updateCurrentBackground();

}
