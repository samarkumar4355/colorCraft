/* ==========================================================
   COLORCRAFT
   THEME HISTORY ENGINE
========================================================== */

import {
    HISTORY_STORAGE_KEY as STORAGE_KEY
} from "../utils/constants.js";


/* ==========================================================
   GET HISTORY
========================================================== */

export function getThemeHistory(){

    const data = localStorage.getItem(STORAGE_KEY);

    if(!data){

        return [];

    }

    return JSON.parse(data);

}


/* ==========================================================
   SAVE THEME
========================================================== */

export function saveTheme(theme){

    const history = getThemeHistory();

    const filteredHistory = history.filter((item)=>{

        return item.background !== theme.background;

    });

    filteredHistory.unshift(theme);

    const latestHistory =
    filteredHistory.slice(0,10);

    localStorage.setItem(

        STORAGE_KEY,

        JSON.stringify(latestHistory)

    );

}