/* ==========================================================
   COLORCRAFT
   DYNAMIC THEME GENERATION ENGINE
========================================================== */


function clamp(value, min, max){

    return Math.min(
        Math.max(value, min),
        max
    );

}


export function generateTheme(
    backgroundColor,
    readableTextColor,
    baseHsl
){

    const hue = baseHsl.h;

    const saturation = baseHsl.s;

    const lightness = baseHsl.l;


    const primaryLightness =
        clamp(lightness, 35, 55);


    const secondaryHue =
        (hue + 30) % 360;


    const borderLightness =
        readableTextColor === "#FFFFFF"
            ? 70
            : 30;

    /* ==========================================
       CONTAINER TEXT COLOR
    ========================================== */

    const containerLightness =
        clamp(lightness + 8, 0, 100);

    const containerTextColor =
        containerLightness > 60
            ? "#000000"
            : "#FFFFFF";

    return {

    background: backgroundColor,

    container:
        `hsl(${hue}, ${saturation}%, ${
            clamp(lightness + 8, 0, 100)
        }%)`,

    text: readableTextColor,

    heading: readableTextColor,

    containerText: containerTextColor,

    primaryButton:
        `hsl(${hue}, ${saturation}%, ${primaryLightness}%)`,

    secondaryButton:
        `hsl(${secondaryHue}, ${saturation}%, ${primaryLightness}%)`,

    border:
        `hsl(${hue}, 20%, ${borderLightness}%)`,

    boxShadow:
        `0 10px 30px hsla(${hue}, ${saturation}%, 10%, 0.25)`

};
}