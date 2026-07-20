/* ==========================================================
   THEME SUGGESTION UI
========================================================== */

export function renderThemeSuggestions(
    container,
    suggestions
){

    container.innerHTML = "";

    suggestions.forEach((item)=>{

        const card =
        document.createElement("div");

        card.className =
        "theme-card";

        let previewStyle = "";

        if(item.label === "Border"){

            previewStyle = `
                background:transparent;
                border:4px solid ${item.value};
            `;

        }
        else if(item.label === "Box Shadow"){

            previewStyle = `
                background:#ffffff;
                box-shadow:${item.value};
            `;

        }
        else{

            previewStyle = `
                background:${item.value};
            `;

        }

        card.innerHTML = `

            <h3 class="theme-label">

                ${item.label}

            </h3>

            <div
                class="theme-preview"
                style="${previewStyle}">

            </div>

            <div class="theme-footer">

                <span class="theme-value">

                    ${item.value}

                </span>

                <button
                    class="theme-copy-btn"
                    data-color="${item.value}">

                    Copy

                </button>

            </div>

        `;

        container.appendChild(card);

    });



    /* ==========================================
       COPY BUTTONS
    ========================================== */

    const buttons =
    container.querySelectorAll(
        ".theme-copy-btn"
    );

    buttons.forEach((button)=>{

        button.addEventListener(
            "click",

            async ()=>{

                const value =
                button.dataset.color;

                await navigator
                .clipboard
                .writeText(value);

                button.textContent =
                "Copied";

                setTimeout(()=>{

                    button.textContent =
                    "Copy";

                },1200);

            }

        );

    });

}