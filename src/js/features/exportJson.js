/* ==========================================================
   EXPORT JSON FILE
========================================================== */

import { triggerDownload } from "../utils/fileDownloader.js";

export function exportJson(theme) {
  const json = JSON.stringify(theme, null, 4);

  const blob = new Blob([json], {
    type: "application/json",
  });

  triggerDownload(blob, "colorcraft-theme.json");
}
