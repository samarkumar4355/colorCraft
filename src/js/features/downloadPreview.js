/* ==========================================================
   DOWNLOAD PREVIEW AS PNG
========================================================== */

import html2canvas from "html2canvas";

export async function downloadPreview(element){

    const canvas = await html2canvas(element);

    const image = canvas.toDataURL("image/png");

    const link = document.createElement("a");

    link.href = image;

    link.download = "ColorCraft-Theme.png";

    link.click();

}