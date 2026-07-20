/* ==========================================================
   COLORCRAFT
   COLOR VALIDATOR

   Responsible For:
   ✓ Validating hex color strings
========================================================== */

import { HEX_REGEX } from "./constants.js";


/* ==========================================================
   VALIDATE HEX COLOR
========================================================== */

export function isValidHex(hex){

    return HEX_REGEX.test(hex);

}
