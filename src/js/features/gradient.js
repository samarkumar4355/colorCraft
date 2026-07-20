/* ==========================================================
   COLORCRAFT
   GRADIENT & BACKGROUND FEATURE

   Responsible For:
   ✓ Background type toggle (solid / gradient)
   ✓ Gradient second-color picker sync
   ✓ Rendering the background preview div
   ✓ Providing the current background CSS value for generation

   Extracted From:
   app.js — Background Type Engine (lines 257–433)
   app.js — getCurrentBackground() (lines 565–608)
========================================================== */

import {
    hexToRgb
} from "../engines/colorConverter.js";

import {
    createGradient
} from "../engines/gradientEngine.js";

import {
    isValidHex
} from "../utils/colorValidator.js";


/* ==========================================================
   PRIVATE HELPERS
========================================================== */

/* Build an rgba() CSS string from an RGB object + opacity */
function toRgba(rgb, opacity){

    return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${opacity})`;

}

function updateGradientPreview(){

    const gradientBackground =
    document.getElementById("gradient-background");

    if(!gradientBackground.checked) return;

    const hexInput =
    document.getElementById("background-color");

    const gradientSecondColor =
    document.getElementById("gradient-second-color");

    const backgroundPreview =
    document.getElementById("background-preview");

    const firstColor = hexInput.value.trim();

    const secondColor = gradientSecondColor.value.trim();

    if(
        isValidHex(firstColor) &&
        isValidHex(secondColor)
    ){

        const gradient =
        createGradient(firstColor, secondColor);

        backgroundPreview.style.background = gradient;

        backgroundPreview.textContent =
            `${firstColor.toUpperCase()} → ${secondColor.toUpperCase()}`;

    }

}


function updateSolidPreview(hex){

    const backgroundPreview =
    document.getElementById("background-preview");

    const opacitySlider =
    document.getElementById("opacity-slider");

    if(!backgroundPreview) return;

    const rgb = hexToRgb(hex);

    const opacity = opacitySlider.value / 100;

    backgroundPreview.style.background = toRgba(rgb, opacity);

    backgroundPreview.textContent =
        hex.toUpperCase();

}


/* ==========================================================
   INIT GRADIENT FEATURE
========================================================== */

export function initGradient(){

    const solidBackground =
    document.getElementById("solid-background");

    const gradientBackground =
    document.getElementById("gradient-background");

    const gradientColorControl =
    document.getElementById("gradient-color-control");

    const gradientSecondColor =
    document.getElementById("gradient-second-color");

    const gradientPickerButton =
    document.getElementById("gradient-picker-btn");

    const gradientNativePicker =
    document.getElementById("gradient-native-picker");


    solidBackground.addEventListener("change", ()=>{

        if(solidBackground.checked){

            gradientColorControl.classList.add("hidden");

            renderBackground();

        }

    });


    gradientBackground.addEventListener("change", ()=>{

        if(gradientBackground.checked){

            gradientColorControl.classList.remove("hidden");

            renderBackground();

        }

    });


    gradientPickerButton.addEventListener("click", ()=>{

        gradientNativePicker.click();

    });


    gradientNativePicker.addEventListener("input", ()=>{

        const color =
        gradientNativePicker.value.toUpperCase();

        gradientSecondColor.value = color;

        updateGradientPreview();

    });


    gradientSecondColor.addEventListener("input", ()=>{

        const color = gradientSecondColor.value.trim();

        if(isValidHex(color)){

            gradientNativePicker.value = color;

            updateGradientPreview();

        }

    });

}


/* ==========================================================
   RENDER BACKGROUND PREVIEW
   Called by: opacity slider, background type toggle
========================================================== */

export function renderBackground(){

    const hexInput =
    document.getElementById("background-color");

    const opacitySlider =
    document.getElementById("opacity-slider");

    const gradientBackground =
    document.getElementById("gradient-background");

    const gradientSecondColor =
    document.getElementById("gradient-second-color");

    const backgroundPreview =
    document.getElementById("background-preview");

    const firstColor = hexInput.value.trim();

    const opacity = Number(opacitySlider.value) / 100;


    if(!isValidHex(firstColor)){
        return;
    }


    /* =========================
       GRADIENT MODE
    ========================= */

    if(gradientBackground.checked){

        const secondColor =
        gradientSecondColor.value.trim();

        if(!isValidHex(secondColor)){
            return;
        }

        const firstRgb = hexToRgb(firstColor);

        const secondRgb = hexToRgb(secondColor);

        const firstRgba  = toRgba(firstRgb,  opacity);

        const secondRgba = toRgba(secondRgb, opacity);

        const gradient =
        createGradient(firstRgba, secondRgba);

        backgroundPreview.style.background = gradient;

        backgroundPreview.textContent =
            `${firstColor.toUpperCase()} → ${secondColor.toUpperCase()}`;

        return;

    }


    /* =========================
       SOLID MODE
    ========================= */

    updateSolidPreview(firstColor);

}


/* ==========================================================
   UPDATE CURRENT BACKGROUND PREVIEW
   Called by: color picker on color change
========================================================== */

export function updateCurrentBackground(){

    const gradientBackground =
    document.getElementById("gradient-background");

    const hexInput =
    document.getElementById("background-color");

    if(gradientBackground.checked){

        updateGradientPreview();

    }else{

        const color = hexInput.value.trim();

        updateSolidPreview(color);

    }

}


/* ==========================================================
   GET CURRENT BACKGROUND CSS VALUE
   Called by: app.js generate theme handler
========================================================== */

export function getCurrentBackground(){

    const hexInput =
    document.getElementById("background-color");

    const opacitySlider =
    document.getElementById("opacity-slider");

    const gradientBackground =
    document.getElementById("gradient-background");

    const gradientSecondColor =
    document.getElementById("gradient-second-color");

    const firstColor = hexInput.value.trim();

    const opacity = Number(opacitySlider.value) / 100;


    /* GRADIENT */

    if(gradientBackground.checked){

        const secondColor =
        gradientSecondColor.value.trim();

        const firstRgb = hexToRgb(firstColor);

        const secondRgb = hexToRgb(secondColor);

        const firstRgba  = toRgba(firstRgb,  opacity);

        const secondRgba = toRgba(secondRgb, opacity);

        return createGradient(firstRgba, secondRgba);

    }


    /* SOLID */

    const rgb = hexToRgb(firstColor);

    return toRgba(rgb, opacity);

}
