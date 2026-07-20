/* ==========================================================
   COPY CSS VARIABLES
========================================================== */

import {
    generateCssVariables
} from "../utils/cssGenerator.js";


export async function copyCssVariables(theme){

    const cssVariables =
        generateCssVariables(theme);

    await navigator.clipboard.writeText(
        cssVariables
    );

}