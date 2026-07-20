/* ==========================================================
   COLORCRAFT
   HISTORY UI

   Responsible For:
   ✓ Rendering history cards in the DOM
   ✓ Handling favorite toggle within history cards

   Note:
   Moved from features/historyCards.js to ui/historyCards.js.
   Rendering code belongs in the UI layer, not features layer.
   features/historyCards.js now re-exports from this file.
========================================================== */

import {
    showToast
}
from "./toast.js";

import {

    saveFavorite,
    removeFavorite,
    isFavorite,

}
from "../features/favoriteEngine.js";

export function renderHistory(

    container,
    history,
    onSelect,
    onFavoriteChange

){

    container.innerHTML = "";

    history.forEach((theme,index)=>{

        const card =
        document.createElement("div");

        card.className =
        "history-card";

        card.dataset.index =
        index;

        card.innerHTML = `

            <div

                class="history-preview"

                style="background:${theme.background};">

            </div>

            <div class="history-footer">

                <span class="history-value">

                    ${theme.background}

                </span>

                <button

                    class="favorite-btn"

                    data-background="${theme.background}">

                    ${isFavorite(theme.background) ? "⭐" : "☆"}

                </button>

            </div>

        `;

        card.addEventListener("click", () => {

          onSelect(theme);

        });



        const favoriteButton = card.querySelector(".favorite-btn");


        favoriteButton.addEventListener(

            "click",

            (event)=>{

                event.stopPropagation();

                if(isFavorite(theme.background)){

                    removeFavorite(
                        theme.background
                    );

                    showToast(
                        "🗑 Removed from Favorites",
                        "info"
                    );

                }

                else{

                    saveFavorite(theme);

                    showToast(
                        "⭐ Added to Favorites"
                    );

                }

                favoriteButton.textContent =

                    isFavorite(theme.background)

                    ? "⭐"

                    : "☆";

                if(onFavoriteChange){

                  onFavoriteChange();

                }

            }

        );

        container.appendChild(card);

        

    });

}
