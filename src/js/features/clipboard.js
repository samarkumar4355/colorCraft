/* ==========================================================
   COLORCRAFT
   CLIPBOARD FEATURE

   Responsible For:
   ✓ Listening to all .copy-btn elements
   ✓ Copying their target element's text to clipboard
   ✓ Showing copy feedback toast and button state

   Extracted From:
   app.js — Copy Engine (lines 443–487)
========================================================== */

import {
    showToast
} from "../ui/toast.js";


/* ==========================================================
   INIT CLIPBOARD COPY BUTTONS
========================================================== */

export function initClipboard(){

    const copyButtons =
    document.querySelectorAll(".copy-btn");

    copyButtons.forEach((button)=>{

        button.addEventListener("click", async ()=>{

            const targetId =
            button.dataset.copyTarget;

            const targetElement =
            document.getElementById(targetId);

            if(!targetElement) return;

            const value =
            targetElement.textContent.trim();

            try{

                await navigator.clipboard.writeText(value);

                button.textContent = "Copied ✓";

                showToast(
                    "📋 Copied to Clipboard",
                    "info"
                );

                setTimeout(()=>{

                    button.textContent = "Copy";

                }, 1500);

            }catch(error){

                console.error("Copy failed:", error);

            }

        });

    });

}
