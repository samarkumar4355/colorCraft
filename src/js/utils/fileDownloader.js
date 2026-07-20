/* ==========================================================
   COLORCRAFT
   FILE DOWNLOADER UTILITY

   Responsible For:
   ✓ Triggering a browser file download from a Blob

   Used By:
   ✓ features/exportCss.js
   ✓ features/exportJson.js

   Note:
   The Blob → createObjectURL → <a>.click() → revokeObjectURL
   pattern was previously duplicated verbatim in both callers.
========================================================== */


export function triggerDownload(blob, filename){

    const url =
    URL.createObjectURL(blob);

    const link =
    document.createElement("a");

    link.href = url;

    link.download = filename;

    link.click();

    URL.revokeObjectURL(url);

}
