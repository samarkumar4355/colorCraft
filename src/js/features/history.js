/* ==========================================================
   COLORCRAFT
   HISTORY SEARCH FEATURE

   Responsible For:
   ✓ Listening to history search input
   ✓ Filtering theme history by keyword
   ✓ Re-rendering history and favorites on filter change

   Extracted From:
   app.js — History Search block (lines 721–781)
========================================================== */

import {
    getThemeHistory
} from "./historyEngine.js";

import {
    renderHistory
} from "../ui/historyCards.js";

import {
    getFavorites
} from "./favoriteEngine.js";

import {
    renderFavorites
} from "../ui/favoriteCards.js";


/* ==========================================================
   INIT HISTORY SEARCH
========================================================== */

export function initHistorySearch(

    historyContainer,
    favoriteContainer,
    onSelect

){

    const historySearch =
    document.getElementById("history-search");

    if(!historySearch) return;

    historySearch.addEventListener(

        "input",

        ()=>{

            const keyword =
            historySearch.value
            .trim()
            .toLowerCase();

            const filteredHistory =
            getThemeHistory().filter(

                (theme)=>{

                    return (

                        theme.background
                        .toLowerCase()
                        .includes(keyword)

                    );

                }

            );

            renderHistory(

                historyContainer,

                filteredHistory,

                onSelect,

                ()=>{

                    renderFavorites(

                        favoriteContainer,

                        getFavorites(),

                        onSelect

                    );

                }

            );

        }

    );

}
