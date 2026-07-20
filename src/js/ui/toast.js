/* ==========================================================
   COLORCRAFT
   TOAST NOTIFICATION UI

   Responsible For:
   ✓ Rendering toast notification messages in the DOM

   Note:
   This is the canonical version of showToast().
   features/toast.js re-exports from here for backward
   compatibility with any existing importers.
========================================================== */


export function showToast(

    message,

    type = "success"

){

    let toast =
    document.getElementById("toast");

    if(!toast){

        toast =
        document.createElement("div");

        toast.id = "toast";

        document.body.appendChild(toast);

    }

    toast.textContent = message;

    toast.className = `toast ${type} show`;

    setTimeout(()=>{

        toast.classList.remove("show");

    },2500);

}
