/* ==========================================================
   COLORCRAFT
   CONTRAST ENGINE
========================================================== */


function normalizeChannel(channel){

    const value = channel / 255;

    if(value <= 0.04045){

        return value / 12.92;

    }

    return Math.pow(
        (value + 0.055) / 1.055,
        2.4
    );

}


export function getLuminance(rgb){

    const r = normalizeChannel(rgb.r);

    const g = normalizeChannel(rgb.g);

    const b = normalizeChannel(rgb.b);


    return (
        0.2126 * r +
        0.7152 * g +
        0.0722 * b
    );

}


export function getContrastRatio(
    firstLuminance,
    secondLuminance
){

    const lighter = Math.max(
        firstLuminance,
        secondLuminance
    );

    const darker = Math.min(
        firstLuminance,
        secondLuminance
    );


    return (
        lighter + 0.05
    ) / (
        darker + 0.05
    );

}


export function getReadableTextColor(backgroundRgb){

    const backgroundLuminance =
        getLuminance(backgroundRgb);


    const whiteLuminance =
        getLuminance({
            r:255,
            g:255,
            b:255
        });


    const blackLuminance =
        getLuminance({
            r:0,
            g:0,
            b:0
        });


    const whiteContrast =
        getContrastRatio(
            backgroundLuminance,
            whiteLuminance
        );


    const blackContrast =
        getContrastRatio(
            backgroundLuminance,
            blackLuminance
        );


    return whiteContrast > blackContrast
        ? "#FFFFFF"
        : "#000000";

}



/* ==========================================================
   ALPHA BLENDING ENGINE
========================================================== */

export function blendColors(
    foregroundRgb,
    backgroundRgb,
    opacity
){

    return {

        r: Math.round(
            foregroundRgb.r * opacity +
            backgroundRgb.r * (1 - opacity)
        ),

        g: Math.round(
            foregroundRgb.g * opacity +
            backgroundRgb.g * (1 - opacity)
        ),

        b: Math.round(
            foregroundRgb.b * opacity +
            backgroundRgb.b * (1 - opacity)
        )

    };

}