/* ==========================================================
   COLORCRAFT
   colorConverter.js

   Responsible For:
   ✓ HEX → RGB
   ✓ HEX → HSL
========================================================== */


/* ==========================================================
   HEX TO RGB
========================================================== */

export function hexToRgb(hex){

    // Remove #
    hex = hex.replace("#", "");

    // Convert HEX pairs into decimal numbers
    const red = parseInt(hex.substring(0, 2), 16);

    const green = parseInt(hex.substring(2, 4), 16);

    const blue = parseInt(hex.substring(4, 6), 16);


    return {
        r: red,
        g: green,
        b: blue
    };

}


/* ==========================================================
   HEX TO HSL
========================================================== */

export function hexToHsl(hex){

    const { r, g, b } = hexToRgb(hex);


    // Convert RGB from 0–255 to 0–1

    const red = r / 255;

    const green = g / 255;

    const blue = b / 255;


    const max = Math.max(red, green, blue);

    const min = Math.min(red, green, blue);


    let hue = 0;

    let saturation = 0;

    let lightness = (max + min) / 2;


    const difference = max - min;


    if(difference !== 0){

        saturation =
            lightness > 0.5
                ? difference / (2 - max - min)
                : difference / (max + min);


        switch(max){

            case red:

                hue =
                    (green - blue) / difference
                    + (green < blue ? 6 : 0);

                break;


            case green:

                hue =
                    (blue - red) / difference + 2;

                break;


            case blue:

                hue =
                    (red - green) / difference + 4;

                break;

        }


        hue = hue * 60;

    }


    return {

        h: Math.round(hue),

        s: Math.round(saturation * 100),

        l: Math.round(lightness * 100)

    };

}