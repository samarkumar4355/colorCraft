/* ==========================================================
   COLORCRAFT
   SURFACE COLOR ENGINE
========================================================== */


/*
    Mix two RGB colors.

    amount = 0   → first color
    amount = 1   → second color
*/

function mixColors(
    firstRgb,
    secondRgb,
    amount
){

    return {

        r: Math.round(
            firstRgb.r +
            (secondRgb.r - firstRgb.r) * amount
        ),

        g: Math.round(
            firstRgb.g +
            (secondRgb.g - firstRgb.g) * amount
        ),

        b: Math.round(
            firstRgb.b +
            (secondRgb.b - firstRgb.b) * amount
        )

    };

}





/* ==========================================================
   GENERATE SURFACE COLOR
========================================================== */

export function generateSurfaceColor(
    backgroundRgb
){

    const averageBrightness =
        (
            backgroundRgb.r +
            backgroundRgb.g +
            backgroundRgb.b
        ) / 3;


    /* Light background → slightly darker surface */

    if(averageBrightness > 140){

        return mixColors(

            backgroundRgb,

            {
                r:0,
                g:0,
                b:0
            },

            0.08

        );

    }


    /* Dark background → slightly lighter surface */

    return mixColors(

        backgroundRgb,

        {
            r:255,
            g:255,
            b:255
        },

        0.08

    );

}