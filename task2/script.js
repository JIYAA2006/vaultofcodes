/*
    VAULTOFCODES CAREER PORTAL

    Google Sheet data is loaded dynamically.

    IMPORTANT:
    Replace the URL below with your deployed
    Google Apps Script Web App URL.
*/

const CAREER_DATA_URL =
    "PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE";


/* =========================
   APPLICATION STATE
========================= */

const state = {

    all: [],

    type: "All",

    search: "",

    department: "",

    mode: "",

    location: "",

    sort: "newest"

};


/* =========================
   DOM ELEMENTS
========================= */

const els = {

    nav:
        document.getElementById("nav"),

    mobileMenu:
        document.getElementById("mobileMenu"),

    tabs:
        [...document.querySelectorAll(".tab")],

    search:
        document.getElementById("searchInput"),

    department:
        document.getElementById("departmentFilter"),

    mode:
        document.getElementById("modeFilter"),

    location:
        document.getElementById("locationFilter"),

    clear:
        document.getElementById("clearFilters"),

    sort:
        document.getElementById("sortSelect"),

    count:
        document.getElementById("resultCount"),

    grid:
        document.getElementById("opportunityGrid"),

    stateCard:
        document.getElementById("listingState"),

    heroCount:
        document.getElementById("heroCount"),

    backdrop:
        document.getElementById("modalBackdrop"),

    modal:
        document.getElementById("modalContent"),

    modalClose:
        document.getElementById("modalClose")

};


/* =========================
   MOBILE NAV
========================= */

els.mobileMenu.addEventListener(
    "click",
    () => {

        els.nav.classList.toggle("open");

    }
);


document
    .querySelectorAll(".nav a")
    .forEach(link => {

        link.addEventListener(
            "click",
            () => {

                els.nav.classList.remove("open");

            }
        );

    });


/* =========================
   TABS
========================= */

els.tabs.forEach(tab => {

    tab.addEventListener(
        "click",
        () => {

            els.tabs.forEach(
                t => t.classList.remove("active")
            );

            tab.classList.add("active");

            state.type =
                tab.dataset.type;

            render();

        }
    );

});


/* =========================
   SEARCH
========================= */

els.search.addEventListener(
    "input",
    event => {

        state.search =
            event.target.value
                .trim()
                .toLowerCase();

        render();

    }
);


/* =========================
   FILTERS
========================= */

els.department.addEventListener(
    "change",
    event => {

        state.department =
            event.target.value;

        render();

    }
);


els.mode.addEventListener(
    "change",
    event => {

        state.mode =
            event.target.value;

        render();

    }
);


els.location.addEventListener(
    "change",
    event => {

        state.location =
            event.target.value;

        render();

    }
);


/* =========================
   CLEAR FILTERS
========================= */

els.clear.addEventListener(
    "click",
    () => {

        state.search = "";

        state.department = "";

        state.mode = "";

        state.location = "";

        els.search.value = "";

        els.department.value = "";

        els.mode.value = "";

        els.location.value = "";

        render();

    }
);


/* =========================
   SORT
========================= */

els.sort.addEventListener(
    "change",
    event => {

        state.sort =
            event.target.value;

        render();

    }
);


/* =========================
   MODAL
========================= */

els.modalClose.addEventListener(
    "click",
    closeModal
);


els.backdrop.addEventListener(
    "click",
    event => {

        if (
            event.target ===
            els.backdrop
        ) {

            closeModal();

        }

    }
);


document.addEventListener(
    "keydown",
    event => {

        if (event.key === "Escape") {

            closeModal();

        }

    }
);


/* =========================
   NORMALIZE DATA
========================= */

function normalize(value) {

    return String(value ?? "")
        .trim();

}


function normalizeOpportunity(row) {

    const keys =
        Object.keys(row);


    function get(...names) {

        const key =
            keys.find(
                key =>
                    names.includes(
                        key
                            .toLowerCase()
                            .replace(
                                /[\s_-]/g,
                                ""
                            )
                    )
            );

        return key
            ? row[key]
            : "";

    }


    return {

        id:
            normalize(
                get("id")
            ),

        title:
            normalize(
                get(
                    "title",
                    "position",
                    "positiontitle"
                )
            ),

        type:
            normalize(
                get(
                    "type",
                    "opportunitytype"
                )
            ),

        department:
            normalize(
                get("department")
            ),

        location:
            normalize(
                get("location")
            ),

        mode:
            normalize(
                get(
                    "mode",
                    "workmode"
                )
            ),

        experience:
            normalize(
                get("experience")
            ),

        duration:
            normalize(
                get("duration")
            ),

        skills:
            normalize(
                get("skills")
            ),

        description:
            normalize(
                get(
                    "description",
                    "shortdescription"
                )
            ),

        deadline:
            normalize(
                get(
                    "deadline",
                    "applicationdeadline"
                )
            ),

        applyLink:
            normalize(
                get(
                    "applylink",
                    "applyurl",
                    "applicationlink"
                )
            ),

        status:
            normalize(
                get("status")
            ),

        featured:
            normalize(
                get("featured")
            ).toLowerCase() === "true",

        createdAt:
            normalize(
                get(
                    "createdat",
                    "createddate",
                    "date"
                )
            )

    };

}


/* =========================
   LOAD GOOGLE SHEET DATA
========================= */

async function loadOpportunities() {

    if (
        CAREER_DATA_URL.includes(
            "PASTE_YOUR"
        )
    ) {

        showState(

            "Google Sheets connection required",

            "Add your deployed Google Apps Script Web App URL in script.js.",

            "config"

        );

        return;

    }


    try {

        const response =
            await fetch(
                CAREER_DATA_URL,
                {
                    method: "GET",
                    cache: "no-store"
                }
            );


        if (!response.ok) {

            throw new Error(
                `HTTP ${response.status}`
            );

        }


        const payload =
            await response.json();


        const rows =
            Array.isArray(payload)
                ? payload
                : (
                    payload.data ||
                    payload.opportunities ||
                    []
                );


        if (
            !Array.isArray(rows)
        ) {

            throw new Error(
                "Invalid data format"
            );

        }


        /*
            ONLY ACTIVE OPPORTUNITIES
            ARE SHOWN.
        */

        state.all =
            rows
                .map(
                    normalizeOpportunity
                )
                .filter(
                    item =>
                        item.title &&
                        item.status
                            .toLowerCase() ===
                        "active"
                );


        populateFilters(
            state.all
        );


        els.heroCount.textContent =
            state.all.length;


        render();

    }

    catch (error) {

        console.error(error);

        showState(

            "We're unable to load current opportunities.",

            "Please try again later. Check the Google Sheet endpoint and network connection.",

            "error"

        );

    }

}


/* =========================
   POPULATE FILTERS
========================= */

function populateFilters(items) {

    fillSelect(
        els.department,

        unique(
            items.map(
                x => x.department
            )
        ),

        "All departments"
    );


    fillSelect(
        els.mode,

        unique(
            items.map(
                x => x.mode
            )
        ),

        "All work modes"
    );


    fillSelect(
        els.location,

        unique(
            items.map(
                x => x.location
            )
        ),

        "All locations"
    );

}


function fillSelect(
    select,
    values,
    firstLabel
) {

    const current =
        select.value;


    select.innerHTML =
        `<option value="">
            ${firstLabel}
        </option>`;


    values
        .sort(
            (a,b) =>
                a.localeCompare(b)
        )
        .forEach(
            value => {

                if (!value) return;


                const option =
                    document.createElement(
                        "option"
                    );


                option.value =
                    value;

                option.textContent =
                    value;


                select.appendChild(
                    option
                );

            }
        );


    select.value =
        current;

}


function unique(array) {

    return [
        ...new Set(
            array.filter(Boolean)
        )
    ];

}


/* =========================
   FILTER DATA
========================= */

function filteredItems() {

    let items =
        [...state.all];


    /* TYPE */

    if (
        state.type !== "All"
    ) {

        items =
            items.filter(
                item =>
                    item.type
                        .toLowerCase() ===
                    state.type
                        .toLowerCase()
            );

    }


    /* SEARCH */

    if (state.search) {

        items =
            items.filter(
                item => {

                    const searchable =
                        `
                        ${item.title}
                        ${item.skills}
                        ${item.department}
                        `.toLowerCase();


                    return searchable
                        .includes(
                            state.search
                        );

                }
            );

    }


    /* DEPARTMENT */

    if (state.department) {

        items =
            items.filter(
                item =>
                    item.department ===
                    state.department
            );

    }


    /* MODE */

    if (state.mode) {

        items =
            items.filter(
                item =>
                    item.mode ===
                    state.mode
            );

    }


    /* LOCATION */

    if (state.location) {

        items =
            items.filter(
                item =>
                    item.location ===
                    state.location
            );

    }


    /* SORT */

    if (
        state.sort === "title"
    ) {

        items.sort(
            (a,b) =>
                a.title.localeCompare(
                    b.title
                )
        );

    }

    else if (
        state.sort === "deadline"
    ) {

        items.sort(
            (a,b) =>
                dateValue(
                    a.deadline
                ) -
                dateValue(
                    b.deadline
                )
        );

    }

    else {

        items.sort(
            (a,b) => {

                if (
                    a.featured !==
                    b.featured
                ) {

                    return a.featured
                        ? -1
                        : 1;

                }


                return (
                    dateValue(
                        b.createdAt
                    ) -
                    dateValue(
                        a.createdAt
                    )
                );

            }
        );

    }


    return items;

}


/* =========================
   RENDER
========================= */

function render() {

    const items =
        filteredItems();


    els.count.textContent =
        `${items.length}
        opportunity${
            items.length === 1
                ? ""
                : "ies"
        }
        available`;


    if (
        !state.all.length
    ) {

        if (
            CAREER_DATA_URL.includes(
                "PASTE_YOUR"
            )
        ) {

            return;

        }


        showState(

            "No opportunities are currently available.",

            "Please check back soon.",

            "empty"

        );

        return;

    }


    if (!items.length) {

        els.grid.innerHTML = "";

        showState(

            "No matching opportunities.",

            "Try removing a filter or changing your search.",

            "empty"

        );

        return;

    }


    els.stateCard.style.display =
        "none";


    els.grid.innerHTML =
        items
            .map(
                cardTemplate
            )
            .join("");


    /* DETAILS BUTTON */

    els.grid
        .querySelectorAll(
            "[data-details]"
        )
        .forEach(
            button => {

                button.addEventListener(
                    "click",
                    () => {

                        openModal(
                            button.dataset.details
                        );

                    }
                );

            }
        );


    /* APPLY BUTTON */

    els.grid
        .querySelectorAll(
            "[data-apply]"
        )
        .forEach(
            button => {

                button.addEventListener(
                    "click",
                    () => {

                        const url =
                            button.dataset.apply;


                        if (
                            url &&
                            url !== "#"
                        ) {

                            window.open(
                                url,
                                "_blank",
                                "noopener,noreferrer"
                            );

                        }

                    }
                );

            }
        );

}


/* =========================
   CARD TEMPLATE
========================= */

function cardTemplate(item) {

    const skills =
        item.skills
            .split(",")
            .map(
                skill =>
                    skill.trim()
            )
            .filter(Boolean)
            .slice(0,5);


    const encoded =
        encodeURIComponent(
            JSON.stringify(item)
        );


    return `

        <article class="opportunity-card">

            <div class="opp-top">

                <span class="opp-type">

                    ${escapeHtml(
                        item.type ||
                        "Opportunity"
                    )}

                </span>


                ${
                    item.featured

                    ? `
                        <span class="opp-featured">
                            Featured
                        </span>
                    `

                    : ""
                }

            </div>


            <div class="department">

                ${escapeHtml(
                    item.department ||
                    "General"
                )}

            </div>


            <h3>

                ${escapeHtml(
                    item.title
                )}

            </h3>


            <div class="opp-meta">

                <span>
                    ⌖
                    ${escapeHtml(
                        item.location ||
                        "—"
                    )}
                </span>


                <span>
                    ◷
                    ${escapeHtml(
                        item.mode ||
                        "—"
                    )}
                </span>


                <span>
                    ▣
                    ${escapeHtml(
                        item.experience ||
                        "—"
                    )}
                </span>


                <span>
                    ◫
                    ${escapeHtml(
                        item.duration ||
                        "—"
                    )}
                </span>

            </div>


            <p class="opp-desc">

                ${escapeHtml(
                    item.description ||
                    "Explore this opportunity and learn more about the role."
                )}

            </p>


            <div class="skill-list">

                ${
                    skills
                        .map(
                            skill =>
                                `
                                <span>
                                    ${escapeHtml(
                                        skill
                                    )}
                                </span>
                                `
                        )
                        .join("")
                }

            </div>


            <div class="opp-bottom">

                <div class="deadline">

                    <span>
                        Application deadline
                    </span>

                    <strong>
                        ${escapeHtml(
                            item.deadline ||
                            "Open until filled"
                        )}
                    </strong>

                </div>


                <div class="opp-actions">

                    <button
                        class="small-btn"
                        data-details="${encoded}"
                    >
                        Details
                    </button>


                    <button
                        class="small-btn apply"
                        data-apply="${escapeHtml(
                            item.applyLink || "#"
                        )}"
                    >
                        Apply
                    </button>

                </div>

            </div>

        </article>

    `;

}


/* =========================
   DETAILS MODAL
========================= */

function openModal(encodedItem) {

    const item =
        JSON.parse(
            decodeURIComponent(
                encodedItem
            )
        );


    const skills =
        item.skills
            .split(",")
            .map(
                skill =>
                    skill.trim()
            )
            .filter(Boolean);


    els.modal.innerHTML = `

        <span class="opp-type">

            ${escapeHtml(
                item.type ||
                "Opportunity"
            )}

        </span>


        ${
            item.featured

            ? `
                <span class="opp-featured">
                    Featured
                </span>
            `

            : ""
        }


        <h2
            class="modal-title"
            style="margin-top:16px"
        >

            ${escapeHtml(
                item.title
            )}

        </h2>


        <div class="modal-grid">

            ${detail(
                "Department",
                item.department
            )}

            ${detail(
                "Location",
                item.location
            )}

            ${detail(
                "Work mode",
                item.mode
            )}

            ${detail(
                "Experience",
                item.experience
            )}

            ${detail(
                "Duration",
                item.duration
            )}

            ${detail(
                "Deadline",
                item.deadline
            )}

        </div>


        <h3>
            About this opportunity
        </h3>


        <p class="modal-description">

            ${escapeHtml(
                item.description
            )}

        </p>


        <h3>
            Skills required
        </h3>


        <div class="modal-skills">

            ${
                skills
                    .map(
                        skill =>
                            `
                            <span>
                                ${escapeHtml(
                                    skill
                                )}
                            </span>
                            `
                    )
                    .join("")
            }

        </div>


        <div class="modal-apply">

            <button
                class="btn primary"
                id="modalApply"
            >
                Apply Now →
            </button>

        </div>

    `;


    document
        .getElementById(
            "modalApply"
        )
        .addEventListener(
            "click",
            () => {

                if (
                    item.applyLink &&
                    item.applyLink !== "#"
                ) {

                    window.open(
                        item.applyLink,
                        "_blank",
                        "noopener,noreferrer"
                    );

                }

            }
        );


    els.backdrop.classList.add(
        "open"
    );

    document.body.classList.add(
        "modal-open"
    );

}


function detail(
    label,
    value
) {

    return `

        <div>

            <small>
                ${label}
            </small>

            <strong>
                ${escapeHtml(
                    value ||
                    "—"
                )}
            </strong>

        </div>

    `;

}


/* =========================
   CLOSE MODAL
========================= */

function closeModal() {

    els.backdrop.classList.remove(
        "open"
    );

    document.body.classList.remove(
        "modal-open"
    );

}


/* =========================
   LOADING / ERROR / EMPTY
========================= */

function showState(
    title,
    message,
    type
) {

    els.stateCard.style.display =
        "block";

    els.grid.innerHTML = "";


    let icon = "";


    if (type === "error") {

        icon = "!";

    }

    else if (type === "empty") {

        icon = "⌕";

    }

    else if (type === "config") {

        icon = "⚙";

    }


    els.stateCard.innerHTML = `

        <div
            style="
                font-size:30px;
                color:#ef476f;
                font-weight:800;
            "
        >
            ${icon}
        </div>


        <h3>
            ${escapeHtml(
                title
            )}
        </h3>


        <p>
            ${escapeHtml(
                message
            )}
        </p>

    `;

}


/* =========================
   DATE
========================= */

function dateValue(value) {

    const timestamp =
        Date.parse(value);


    return Number.isNaN(
        timestamp
    )
        ? Number.MAX_SAFE_INTEGER
        : timestamp;

}


/* =========================
   HTML SECURITY
========================= */

function escapeHtml(value) {

    return String(
        value ?? ""
    )
        .replaceAll(
            "&",
            "&amp;"
        )
        .replaceAll(
            "<",
            "&lt;"
        )
        .replaceAll(
            ">",
            "&gt;"
        )
        .replaceAll(
            '"',
            "&quot;"
        )
        .replaceAll(
            "'",
            "&#039;"
        );

}


/* =========================
   START APPLICATION
========================= */

loadOpportunities();