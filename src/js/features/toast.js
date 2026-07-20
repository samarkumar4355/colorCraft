/* ==========================================================
   COLORCRAFT
   TOAST — RE-EXPORT SHIM

   The canonical implementation has moved to:
   ui/toast.js

   This file re-exports from there so that any existing
   importers (e.g. features/historyCards.js path references)
   continue to work unchanged.
========================================================== */

export { showToast } from "../ui/toast.js";