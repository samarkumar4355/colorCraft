/* ==========================================================
   GRADIENT ENGINE
========================================================== */


export function createGradient( colorOne, colorTwo, direction = "to right"){
 
    return `linear-gradient(${direction},  ${colorOne},  ${colorTwo}  )`;
 
}