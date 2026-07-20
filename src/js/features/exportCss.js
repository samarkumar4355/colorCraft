/* ==========================================================
   EXPORT CSS FILE
========================================================== */

import {
    generateCssVariables
} from "../utils/cssGenerator.js";

import {
    triggerDownload
} from "../utils/fileDownloader.js";


export function exportCss(theme){

    const css = generateCssVariables(theme);

    const blob = new Blob(
        [css],
        { type:"text/css" }
    );

    triggerDownload(blob, "colorcraft-theme.css");

}