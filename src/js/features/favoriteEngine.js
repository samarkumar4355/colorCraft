/* ==========================================================
   COLORCRAFT
   FAVORITE THEME ENGINE
========================================================== */

import {
    FAVORITE_STORAGE_KEY as STORAGE_KEY
} from "../utils/constants.js";


/* ==========================================================
   GET FAVORITES
========================================================== */

export function getFavorites(){

    const data = localStorage.getItem(STORAGE_KEY);

    if(!data){

        return [];

    }

    return JSON.parse(data);

}


/* ==========================================================
   SAVE FAVORITE
========================================================== */

export function saveFavorite(theme){

    const favorites = getFavorites();

    const alreadyExists = favorites.some((item)=>{

        return item.background === theme.background;

    });

    if(alreadyExists){

        return;

    }

    favorites.unshift(theme);

    localStorage.setItem(

        STORAGE_KEY,

        JSON.stringify(favorites)

    );

}


/* ==========================================================
   REMOVE FAVORITE
========================================================== */

export function removeFavorite(background){

    const favorites = getFavorites().filter((item)=>{

        return item.background !== background;

    });

    localStorage.setItem(

        STORAGE_KEY,

        JSON.stringify(favorites)

    );

}


/* ==========================================================
   CHECK FAVORITE
========================================================== */

export function isFavorite(background){

    return getFavorites().some((item)=>{

        return item.background === background;

    });

}