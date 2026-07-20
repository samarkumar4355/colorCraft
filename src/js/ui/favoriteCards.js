/* ==========================================================
   COLORCRAFT
   FAVORITE THEMES UI

   Responsible For:
   ✓ Rendering favorite theme cards in the DOM
   ✓ Handling remove-favorite action within cards

   Note:
   Moved from features/favoriteCards.js to ui/favoriteCards.js.
   Rendering code belongs in the UI layer, not features layer.
   features/favoriteCards.js now re-exports from this file.
========================================================== */

import {

    removeFavorite,
    getFavorites

}

from "../features/favoriteEngine.js";

export function renderFavorites(

    container,
    favorites,
    onSelect

){

    container.innerHTML = "";

    favorites.forEach((theme)=>{

        const card =
        document.createElement("div");

        card.className =
        "history-card";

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

                    class="remove-favorite">

                    🗑

                </button>

            </div>

        `;

        card.addEventListener("click",()=>{

            onSelect(theme);

        });

        const removeButton =
        card.querySelector(".remove-favorite");

        removeButton.addEventListener(

            "click",

            (event)=>{

                event.stopPropagation();

                removeFavorite(
                    theme.background
                );

                renderFavorites(

                    container,

                    getFavorites(),

                    onSelect

                );

            }

        );

        container.appendChild(card);

    });

}
