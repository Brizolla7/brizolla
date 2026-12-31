
// =====================================
// CONFIGURAÇÃO DO WHATSAPP
// =====================================

// 55 + DDD + número da empresa, apenas dígitos.
const WHATSAPP = "5545999166166";
const CONTACT_EMAIL = "Brizollaserv@gmail.com";


// =====================================
// MENU INTERATIVO
// =====================================

const menuToggle = document.querySelector(".menu-toggle");
const menu = document.querySelector("#menu");

function closeMenu() {
    menu.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menu");
}

menuToggle.addEventListener("click", () => {

    const open = menu.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(open));

    menuToggle.setAttribute(
        "aria-label",
        open ? "Fechar menu" : "Abrir menu"
    );

});

menu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeMenu();
    }
});


// =====================================
// MENU ATIVO DURANTE A ROLAGEM
// =====================================

const navigationLinks = [
    ...menu.querySelectorAll("a:not(.button)")
];

const sections = navigationLinks.map(link => {
    return document.querySelector(link.getAttribute("href"));
});

function updateNavigation() {

    let current = sections[0];

    sections.forEach(section => {
        if (section.getBoundingClientRect().top <= 145) {
            current = section;
        }
    });

    navigationLinks.forEach((link, index) => {

        link.classList.toggle(
            "nav-active",
            sections[index] === current
        );

    });

}

window.addEventListener(
    "scroll",
    updateNavigation,
    { passive: true }
);

updateNavigation();


// =====================================
// CARROSSEL DOS CAMINHÕES
// =====================================

const slides = [

    {
        file: "constellation",
        name: "VW Constellation 24-250",
        type: "MUNCK",
        alt: "VW Constellation 24-250"
    },

    {
        file: "vw-5-140",
        name: "Volkswagen 5-140",
        type: "CESTO AÉREO",
        alt: "Volkswagen 5-140"
    },

    {
        file: "hilux",
        name: "Toyota Hilux",
        type: "CESTO AÉREO",
        alt: "Toyota Hilux"
    },

    {
        file: "f250",
        name: "Ford F-250",
        type: "CESTO AÉREO",
        alt: "Ford F-250"
    }

];

let slideIndex = 0;

const heroImage = document.querySelector("#hero-image");
const heroName = document.querySelector("#hero-name");
const heroCategory = document.querySelector("#hero-category");
const heroDots = document.querySelector("#hero-dots");


// CRIAR INDICADORES

slides.forEach((slide, index) => {

    const dot = document.createElement("button");

    dot.type = "button";

    dot.setAttribute(
        "aria-label",
        "Exibir " + slide.name
    );

    dot.addEventListener("click", () => {
        showSlide(index);
    });

    heroDots.appendChild(dot);

});


// EXIBIR FOTO

function showSlide(index) {

    slideIndex = (index + slides.length) % slides.length;

    const slide = slides[slideIndex];

    // CAMINHO DAS FOTOS

    heroImage.src = `IMG/${slide.file}.jpg`;

    heroImage.alt = slide.alt;

    heroName.textContent = slide.name;

    heroCategory.textContent = slide.type;

    // REINICIAR ANIMAÇÃO

    heroImage.style.animation = "none";

    void heroImage.offsetWidth;

    heroImage.style.animation = "";

    [...heroDots.children].forEach((dot, index) => {

        dot.classList.toggle(
            "active",
            index === slideIndex
        );

        dot.setAttribute(
            "aria-pressed",
            String(index === slideIndex)
        );

    });

}


// BOTÕES DO CARROSSEL

document.querySelector("#previous-slide")
    .addEventListener("click", () => {
        showSlide(slideIndex - 1);
    });

document.querySelector("#next-slide")
    .addEventListener("click", () => {
        showSlide(slideIndex + 1);
    });

showSlide(0);


// =====================================
// FILTROS DA FROTA
// =====================================

const filters = document.querySelectorAll(".filter");
const vehicles = document.querySelectorAll(".vehicle");

filters.forEach(button => {

    button.addEventListener("click", () => {

        const selected = button.dataset.filter;

        filters.forEach(item => {

            const active = item === button;

            item.classList.toggle("active", active);

            item.setAttribute(
                "aria-pressed",
                String(active)
            );

        });

        vehicles.forEach(card => {

            card.hidden = !(

                selected === "todos" ||

                card.dataset.category === selected

            );

        });

    });

});


// =====================================
// AMPLIAÇÃO DAS FOTOS
// =====================================

const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightbox-image");
const lightboxCaption = document.querySelector("#lightbox-caption");

document.querySelectorAll("[data-photo]").forEach(photo => {

    photo.addEventListener("click", () => {

        lightboxImage.src = photo.dataset.photo;

        lightboxImage.alt = photo.dataset.alt;

        lightboxCaption.textContent = photo.dataset.alt;

        lightbox.showModal();

    });

});

document.querySelector("#close-lightbox")
    .addEventListener("click", () => {

        lightbox.close();

    });

lightbox.addEventListener("click", event => {

    if (event.target === lightbox) {
        lightbox.close();
    }

});

const vehicleDialog = document.querySelector("#vehicle-dialog");
const vehicleDialogImage = document.querySelector("#vehicle-dialog-image");
const vehicleDialogType = document.querySelector("#vehicle-dialog-type");
const vehicleDialogTitle = document.querySelector("#vehicle-dialog-title");
const vehicleDialogDescription = document.querySelector("#vehicle-dialog-description");
const vehicleDialogSpecs = document.querySelector("#vehicle-dialog-specs");
const vehicleDialogRequest = document.querySelector("#vehicle-dialog-request");
let vehicleDialogReturnFocus = null;
let vehicleDialogScrollPosition = null;
let restoreVehicleDialogPosition = true;

document.querySelectorAll("[data-vehicle-details]").forEach(button => {

    button.addEventListener("click", () => {

        const card = button.closest(".vehicle");
        const photo = card.querySelector(".vehicle-photo img");

        vehicleDialogImage.src = photo.currentSrc || photo.src;
        vehicleDialogImage.alt = photo.alt;
        vehicleDialogType.textContent = card.querySelector(".type").textContent;
        vehicleDialogTitle.textContent = card.querySelector("h3").textContent;
        vehicleDialogDescription.textContent = card.dataset.description;
        vehicleDialogSpecs.replaceChildren(
            card.querySelector("dl").cloneNode(true)
        );
        vehicleDialogRequest.dataset.vehicle = button.dataset.vehicleDetails;

        vehicleDialogReturnFocus = button;
        vehicleDialogScrollPosition = {
            left: window.scrollX,
            top: window.scrollY
        };
        restoreVehicleDialogPosition = true;

        vehicleDialog.showModal();

    });

});

vehicleDialog.addEventListener("close", () => {

    if (!restoreVehicleDialogPosition || !vehicleDialogScrollPosition) {
        return;
    }

    requestAnimationFrame(() => {
        const previousScrollBehavior =
            document.documentElement.style.scrollBehavior;

        document.documentElement.style.scrollBehavior = "auto";
        vehicleDialogReturnFocus.focus({ preventScroll: true });
        window.scrollTo(
            vehicleDialogScrollPosition.left,
            vehicleDialogScrollPosition.top
        );
        document.documentElement.style.scrollBehavior =
            previousScrollBehavior;
    });

});

document.querySelector("#close-vehicle-dialog")
    .addEventListener("click", () => {
        vehicleDialog.close();
    });

vehicleDialog.addEventListener("click", event => {

    if (event.target === vehicleDialog) {
        vehicleDialog.close();
    }

});


// =====================================
// SELECIONAR VEÍCULO PARA ORÇAMENTO
// =====================================

const vehicleSelect = document.querySelector("#vehicle-select");

document.querySelectorAll("[data-vehicle]").forEach(button => {

    button.addEventListener("click", () => {

        vehicleSelect.value = button.dataset.vehicle;

        if (vehicleDialog.open) {
            restoreVehicleDialogPosition = false;
            vehicleDialog.close();
        }

        document.querySelector("#contato").scrollIntoView({
            behavior: "smooth"
        });

    });

});


// =====================================
// FORMULÁRIO DE CONTATO
// =====================================

const form = document.querySelector("#quote-form");
const quoteResult = document.querySelector("#quote-result");
const quoteText = document.querySelector("#quote-text");
const formStatus = document.querySelector("#form-status");
const whatsappLink = document.querySelector("#send-whatsapp");
const emailLink = document.querySelector("#send-email");

form.addEventListener("submit", event => {

    event.preventDefault();

    const data = new FormData(form);

    const message = [

        "Olá, Brizolla Locações!",

        "Gostaria de solicitar um orçamento.",

        "",

        "Nome: " + data.get("nome"),

        "Equipamento: " + data.get("veiculo"),

        "Serviço: " + data.get("servico")

    ].join("\n");

    quoteText.value = message;

    whatsappLink.href =
        "https://wa.me/" +
        WHATSAPP +
        "?text=" +
        encodeURIComponent(message);

    const emailBody = [
        "Prezados(as),",
        "",
        "Nossa empresa tem interesse em contratar os serviços da Brizolla Locações e solicita, por gentileza, uma proposta comercial para a demanda abaixo.",
        "",
        "Responsável pelo contato: " + data.get("nome"),
        "Equipamento solicitado: " + data.get("veiculo"),
        "Serviço e local de execução: " + data.get("servico"),
        "",
        "Solicitamos que a proposta informe a disponibilidade, os valores e as condições para a contratação.",
        "",
        "Agradecemos a atenção e aguardamos o retorno.",
        "",
        "Atenciosamente,",
        data.get("nome")
    ].join("\n");

    const emailUrl = new URL("https://mail.google.com/mail/");
    emailUrl.searchParams.set("view", "cm");
    emailUrl.searchParams.set("fs", "1");
    emailUrl.searchParams.set("to", CONTACT_EMAIL);
    emailUrl.searchParams.set("su", "Orçamento para um serviço");
    emailUrl.searchParams.set("body", emailBody);
    emailLink.href = emailUrl.toString();

    quoteResult.hidden = false;

    formStatus.textContent =
        "Solicitação preparada com sucesso!";

});


// COPIAR SOLICITAÇÃO

document.querySelector("#copy-quote")
    .addEventListener("click", async () => {

        try {

            await navigator.clipboard.writeText(quoteText.value);

            formStatus.textContent = "Solicitação copiada!";

        } catch (error) {

            quoteText.focus();

            quoteText.select();

            formStatus.textContent =
                "Pressione Ctrl + C para copiar.";

        }

    });


// =====================================
// ANO AUTOMÁTICO DO RODAPÉ
// =====================================

document.querySelector("#year").textContent =
    new Date().getFullYear();


// =====================================
// MAPA INTERATIVO DO BRASIL
// =====================================

const mapContainer = document.querySelector("#map");
const resetMapButton = document.querySelector("#reset-map");
const focusPrButton = document.querySelector("#focus-pr");
const mapHeading = document.querySelector("#map-heading");
const mapStatus = document.querySelector("#map-status");

const svgNS = "http://www.w3.org/2000/svg";

const IBGE_URL =
    "https://servicodados.ibge.gov.br/api/v3/malhas/paises/BR" +
    "?formato=application/vnd.geo+json" +
    "&qualidade=minima" +
    "&intrarregiao=UF";


// CÓDIGOS DOS ESTADOS

const stateCodes = {

    11: "RO",
    12: "AC",
    13: "AM",
    14: "RR",
    15: "PA",
    16: "AP",
    17: "TO",
    21: "MA",
    22: "PI",
    23: "CE",
    24: "RN",
    25: "PB",
    26: "PE",
    27: "AL",
    28: "SE",
    29: "BA",
    31: "MG",
    32: "ES",
    33: "RJ",
    35: "SP",
    41: "PR",
    42: "SC",
    43: "RS",
    50: "MS",
    51: "MT",
    52: "GO",
    53: "DF"

};

// ESTADOS ONDE A BRIZOLLA ATUA

const operatingStates = new Set([
    "BA",
    "ES",
    "GO",
    "MT",
    "MS",
    "MG",
    "PR",
    "RJ",
    "RS",
    "RO",
    "SP",
    "TO"
]);

const stateNames = {
    BA: "BAHIA",
    ES: "ESPÍRITO SANTO",
    GO: "GOIÁS",
    MT: "MATO GROSSO",
    MS: "MATO GROSSO DO SUL",
    MG: "MINAS GERAIS",
    PR: "PARANÁ",
    RJ: "RIO DE JANEIRO",
    RS: "RIO GRANDE DO SUL",
    RO: "RONDÔNIA",
    SP: "SÃO PAULO",
    TO: "TOCANTINS"
};

const stateCities = {
    BA: [
        { name: "Salvador", coordinates: [-38.5014, -12.9777] },
        { name: "Camaçari", coordinates: [-38.3242, -12.6975] }
    ],
    ES: [
        { name: "Guriri", coordinates: [-39.7415, -18.7350] },
        { name: "Guarapari", coordinates: [-40.5090, -20.6770] },
        { name: "Viana", coordinates: [-40.4930, -20.3900], labelOffset: [4, 8] },
        { name: "Serra", coordinates: [-40.3073, -20.1284], labelOffset: [4, -5] },
        { name: "Cariacica", coordinates: [-40.4165, -20.2632], labelOffset: [-4, 0] }
    ],
    GO: [
        { name: "Goiânia", coordinates: [-49.2643, -16.6869] },
        { name: "Cristalina", coordinates: [-47.6131, -16.7684] },
        { name: "Jataí", coordinates: [-51.7145, -17.8814] }
    ],
    MG: [
        { name: "Simão Pereira", concession: "Eco Rio Minas", coordinates: [-43.3094, -21.9644] },
        { name: "Curvelo", concession: "Eco Rio Minas", coordinates: [-44.4303, -18.7565] },
        { name: "Uberlândia", concession: "Eco Rio Minas", coordinates: [-48.2772, -18.9186] }
    ],
    MT: [
        {
            name: "Canarana",
            coordinates: [-52.2706, -13.5515],
            labelOffset: [5, -4]
        },
        {
            name: "São Carlos",
            coordinates: [-52.968314, -13.626728],
            labelOffset: [5, 6]
        },
        {
            name: "Vila Guarapi II",
            coordinates: [-52.2706, -13.5515],
            labelOffset: [5, 16]
        }
    ],
    MS: [
        { name: "Campo Grande", coordinates: [-54.6201, -20.4697] },
        { name: "Água Clara", coordinates: [-52.8794, -20.4456] },
        { name: "Bataguassu", coordinates: [-52.4222, -21.7152] },
        { name: "Nova Andradina", coordinates: [-53.3438, -22.2351] },
        { name: "Ribas do Rio Pardo", coordinates: [-53.7594, -20.4438] }
    ],
    PR: [
        { name: "Cascavel", coordinates: [-53.4828749, -24.9771073] }
    ],
    RO: [
        { name: "Porto Velho", coordinates: [-63.8999, -8.7608] }
    ],
    SP: [
        {
            name: "São Paulo",
            coordinates: [-46.6333, -23.5505],
            labelOffset: [-3, -7]
        },
        {
            name: "São Bernardo do Campo",
            coordinates: [-46.5654, -23.6913],
            labelOffset: [4, 8]
        }
    ],
    TO: [
        { name: "Gurupi", coordinates: [-49.0680, -11.7290] }
    ]
};

const cityMarkerColors = [
    "#3b82f6",
    "#16a34a",
    "#a855f7",
    "#f97316",
    "#ef4444"
];


// =====================================
// PROJEÇÃO GEOGRÁFICA
// =====================================

function project(coordinate) {

    const longitude = coordinate[0];
    const latitude = coordinate[1];

    return [

        (longitude + 74) * 16,

        (6 - latitude) * 16

    ];

}


// CRIAR ELEMENTOS SVG

function makeSvg(tag, attributes = {}) {

    const element = document.createElementNS(svgNS, tag);

    Object.entries(attributes).forEach(([key, value]) => {
        element.setAttribute(key, value);
    });

    return element;

}


// =====================================
// CONVERTER GEOJSON
// =====================================

function convertGeoJSON(geoJSON) {

    return geoJSON.features.map(feature => {

        const geometry = feature.geometry;

        const uf = stateCodes[Number(feature.properties.codarea)];

        const polygons =
            geometry.type === "MultiPolygon"
                ? geometry.coordinates
                : [geometry.coordinates];

        const paths = [];

        const points = [];

        polygons.forEach(polygon => {

            polygon.forEach(ring => {

                const projectedPoints = ring.map(project);

                points.push(...projectedPoints);

                const path =
                    "M" +
                    projectedPoints
                        .map(point => point.join(","))
                        .join("L") +
                    "Z";

                paths.push(path);

            });

        });

        const xValues = points.map(point => point[0]);

        const yValues = points.map(point => point[1]);

        const minX = Math.min(...xValues);

        const minY = Math.min(...yValues);

        const maxX = Math.max(...xValues);

        const maxY = Math.max(...yValues);

        return {

            uf,

            path: paths.join(" "),

            bounds: [

                minX,

                minY,

                maxX - minX,

                maxY - minY

            ]

        };

    });

}


// =====================================
// CONSTRUIR MAPA INTERATIVO
// =====================================

function createMap(states) {

    mapContainer.innerHTML = "";

    const svg = makeSvg("svg", {

        role: "group",

        "aria-label": "Mapa do Brasil"

    });

    const mainGroup = makeSvg("g");

    svg.appendChild(mainGroup);

    mapContainer.appendChild(svg);

    const paths = new Map();

    let focused = false;

    let animationFrame = null;

    const motionOK = !window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    // LIMITES DO BRASIL

    const minX = Math.min(
        ...states.map(state => state.bounds[0])
    );

    const minY = Math.min(
        ...states.map(state => state.bounds[1])
    );

    const maxX = Math.max(
        ...states.map(state =>
            state.bounds[0] + state.bounds[2]
        )
    );

    const maxY = Math.max(
        ...states.map(state =>
            state.bounds[1] + state.bounds[3]
        )
    );

    const brazilBox = [

        minX - 18,

        minY - 18,

        maxX - minX + 36,

        maxY - minY + 36

    ];


    // ENCONTRAR PARANÁ

    const parana = states.find(
        state => state.uf === "PR"
    );

    if (!parana) {
        throw new Error("Paraná não encontrado.");
    }

    const paranaBox = [

        parana.bounds[0] - 16,

        parana.bounds[1] - 16,

        parana.bounds[2] + 32,

        parana.bounds[3] + 32

    ];

    let currentBox = brazilBox.slice();

    svg.setAttribute(
        "viewBox",
        brazilBox.join(" ")
    );


    // DESENHAR ESTADOS

    states.forEach(state => {

        const isParana = state.uf === "PR";
        const isOperatingState = operatingStates.has(state.uf);

        const path = makeSvg("path", {

            d: state.path,

            class: [
                "map-state-shape",
                isOperatingState ? "operating" : "",
                isParana ? "pr" : ""
            ].filter(Boolean).join(" "),

            "fill-rule": "evenodd"

        });

        const title = makeSvg("title");

        title.textContent = state.uf
            ? (
                isOperatingState
                    ? `${state.uf} - Região atendida pela BRIZOLLA`
                    : `${state.uf}`
            )
            : "Estado";

        path.appendChild(title);

        paths.set(state.uf, path);

        mainGroup.appendChild(path);

        if (isOperatingState) {

            path.setAttribute("tabindex", "0");

            path.setAttribute("role", "button");

            path.setAttribute(
                "aria-label",
                `Explorar ${stateNames[state.uf] || state.uf}`
            );

            path.addEventListener(
                "click",
                () => focusState(state)
            );

            path.addEventListener("keydown", event => {

                if (
                    event.key === "Enter" ||
                    event.key === " "
                ) {

                    event.preventDefault();

                    focusState(state);

                }

            });

        }

    });


    // SIGLA DO PARANÁ

    const paranaLabel = makeSvg("text", {

        x: parana.bounds[0] + parana.bounds[2] * 0.5,

        y: parana.bounds[1] + parana.bounds[3] * 0.54,

        "font-size": 17,

        "text-anchor": "middle",

        class: "map-label-svg"

    });

    paranaLabel.textContent = "PR";

    mainGroup.appendChild(paranaLabel);


    // SIGLA DOS DEMAIS ESTADOS

    const stateLabelGroup = makeSvg("g", {

        class: "map-labels",

        "aria-hidden": "true"

    });

    states.forEach(state => {

        if (!state.uf || state.uf === "PR") return;

        const label = makeSvg("text", {

            x: state.bounds[0] + state.bounds[2] * 0.5,

            y: state.bounds[1] + state.bounds[3] * 0.54,

            "font-size": ["DF", "ES", "RJ", "AL", "SE", "PB", "PE", "RN"].includes(state.uf)
                ? 10
                : 12,

            "text-anchor": "middle",

            class: "map-label-svg"

        });

        label.textContent = state.uf;

        stateLabelGroup.appendChild(label);

    });

    mainGroup.appendChild(stateLabelGroup);


    // =====================================
    // LOCALIZAÇÃO DA BRIZOLLA LOCAÇÕES
    // =====================================

    // Rua Santa Bárbara, 742
    // Pioneiros Catarinenses - Cascavel/PR
    // Coordenadas fornecidas pelo Google Maps.

    const [cx, cy] = project([

        -53.4828749,

        -24.9771073

    ]);

    // LINHAS CURVAS ENTRE CASCAVEL E OS ESTADOS ATENDIDOS

    const routeGroup = makeSvg("g", {

        class: "map-route-group",

        "aria-hidden": "true"

    });

    states
        .filter(state => operatingStates.has(state.uf))
        .forEach((state, index) => {

            const targetX =
                state.bounds[0] + state.bounds[2] * 0.5;

            const targetY =
                state.bounds[1] + state.bounds[3] * 0.5;

            const dx = targetX - cx;

            const dy = targetY - cy;

            const length = Math.hypot(dx, dy) || 1;

            const direction = index % 2 === 0 ? 1 : -1;

            const curve = Math.min(length * 0.18, 54);

            const normalX = (-dy / length) * curve * direction;

            const normalY = (dx / length) * curve * direction;

            const control1X = cx + dx * 0.28 + normalX;

            const control1Y = cy + dy * 0.28 + normalY;

            const control2X = cx + dx * 0.72 + normalX;

            const control2Y = cy + dy * 0.72 + normalY;

            const routeData =
                `M ${cx} ${cy} ` +
                `C ${control1X} ${control1Y} ` +
                `${control2X} ${control2Y} ${targetX} ${targetY}`;

            const route = makeSvg("path", {

                id: `map-route-${state.uf}`,

                d: routeData,

                class: "map-route"

            });

            routeGroup.appendChild(route);

            if (motionOK) {

                const routeDuration = 4.2 + (index % 5) * 0.35;

                for (let runnerIndex = 0; runnerIndex < 2; runnerIndex++) {

                    const runner = makeSvg("circle", {

                        r: 4.2,

                        class: "map-route-runner"

                    });

                    runner.appendChild(makeSvg("animateMotion", {

                        path: routeData,

                        dur: `${routeDuration}s`,

                        begin: `${(-runnerIndex * routeDuration / 3).toFixed(2)}s`,

                        repeatCount: "indefinite",

                        rotate: "auto"

                    }));

                    routeGroup.appendChild(runner);

                }

            }

            routeGroup.appendChild(makeSvg("circle", {

                cx: targetX,

                cy: targetY,

                r: 2.2,

                class: "map-route-point"

            }));

        });

    mainGroup.insertBefore(
        routeGroup,
        paranaLabel
    );

    const cityGroup = makeSvg("g", {

        visibility: "hidden",

        class: "map-city-group"

    });

    mainGroup.appendChild(cityGroup);


    // =====================================
    // ANIMAÇÃO DE ZOOM
    // =====================================

    function setViewBox(target) {

        if (animationFrame !== null) {

            cancelAnimationFrame(animationFrame);

        }

        const from = currentBox.slice();

        const start = performance.now();

        // VELOCIDADE DA ANIMAÇÃO

        const duration = 900;

        function frame(now) {

            const progress = motionOK
                ? Math.min(1, (now - start) / duration)
                : 1;

            const eased =
                1 - Math.pow(1 - progress, 3);

            currentBox = from.map((value, index) => {

                return value +
                    (target[index] - value) * eased;

            });

            svg.setAttribute(
                "viewBox",
                currentBox.join(" ")
            );

            if (progress < 1) {

                animationFrame =
                    requestAnimationFrame(frame);

            } else {

                animationFrame = null;

            }

        }

        animationFrame = requestAnimationFrame(frame);

    }


    // =====================================
    // FOCAR NO ESTADO SELECIONADO
    // =====================================

    function focusState(state) {

        if (focused) return;

        focused = true;

        const uf = state.uf;

        paths.forEach((path, uf) => {

            path.style.display =
                uf === state.uf ? "" : "none";

        });

        paranaLabel.setAttribute(
            "visibility",
            "hidden"
        );

        stateLabelGroup.setAttribute(
            "visibility",
            "hidden"
        );

        const cities = stateCities[uf] || [];
        cityGroup.replaceChildren();
        const placedLabelBounds = [];

        cities.forEach((city, cityIndex) => {

            const [cityX, cityY] = project(city.coordinates);
            const markerColor =
                cityMarkerColors[cityIndex % cityMarkerColors.length];
            const cityMarker = makeSvg("circle", {
                cx: cityX,
                cy: cityY,
                r: 1.6,
                fill: markerColor,
                stroke: "#ffffff",
                class: "map-city-marker"
            });
            const title = makeSvg("title");
            title.textContent = city.concession
                ? `${city.name} - ${city.concession}`
                : city.name;
            cityMarker.appendChild(title);
            cityGroup.appendChild(cityMarker);

            if (motionOK) {
                const pulse = makeSvg("circle", {
                    cx: cityX,
                    cy: cityY,
                    r: 2.8,
                    stroke: markerColor,
                    class: "map-city-pulse"
                });

                pulse.appendChild(makeSvg("animate", {
                    attributeName: "r",
                    values: "1.8;4.2;1.8",
                    dur: "1.8s",
                    repeatCount: "indefinite"
                }));

                pulse.appendChild(makeSvg("animate", {
                    attributeName: "opacity",
                    values: "0.9;0;0.9",
                    dur: "1.8s",
                    repeatCount: "indefinite"
                }));

                cityGroup.appendChild(pulse);
            }

            const label = makeSvg("text", {
                "font-size": 3.8,
                class: "map-city"
            });
            if (city.concession) {
                const concessionLine = makeSvg("tspan", {
                    class: "map-city-concession",
                    "font-size": 3.1
                });
                concessionLine.textContent = city.concession;

                const cityLine = makeSvg("tspan", {
                    class: "map-city-name",
                    "font-size": 3.8
                });
                cityLine.textContent = city.name;

                label.appendChild(concessionLine);
                label.appendChild(cityLine);
            } else {
                label.textContent = city.name;
            }
            cityGroup.appendChild(label);

            const labelPositions = [];

            if (city.labelOffset) {
                const [offsetX, offsetY] = city.labelOffset;
                labelPositions.push([
                    offsetX,
                    offsetY,
                    offsetX < 0 ? "end" : "start"
                ]);
            }

            labelPositions.push(
                [4, -4, "start"],
                [4, 6, "start"],
                [-4, -4, "end"],
                [-4, 6, "end"],
                [0, -7, "middle"],
                [0, 9, "middle"]
            );

            [8, 12, 16, 20, 26].forEach(distance => {
                labelPositions.push(
                    [distance, -distance, "start"],
                    [distance, distance, "start"],
                    [-distance, -distance, "end"],
                    [-distance, distance, "end"],
                    [0, -distance, "middle"],
                    [0, distance, "middle"]
                );
            });

            let labelBounds;

            for (const [offsetX, offsetY, anchor] of labelPositions) {
                const labelX = cityX + offsetX;
                const labelY = cityY + offsetY;
                label.setAttribute("x", labelX);
                label.setAttribute("y", labelY);
                label.setAttribute("text-anchor", anchor);

                if (city.concession) {
                    const concessionLine = label.querySelector(".map-city-concession");
                    const cityLine = label.querySelector(".map-city-name");

                    concessionLine.setAttribute("x", labelX);
                    concessionLine.setAttribute("y", labelY - 2.4);
                    cityLine.setAttribute("x", labelX);
                    cityLine.setAttribute("y", labelY + 2.4);
                }

                const bounds = label.getBBox();
                const hasOverlap = placedLabelBounds.some(other => {
                    const gap = 4;
                    return bounds.x < other.x + other.width + gap &&
                        bounds.x + bounds.width + gap > other.x &&
                        bounds.y < other.y + other.height + gap &&
                        bounds.y + bounds.height + gap > other.y;
                });

                if (!hasOverlap) {
                    labelBounds = bounds;
                    break;
                }

                labelBounds = bounds;
            }

            placedLabelBounds.push(labelBounds);

            const labelX = Math.max(
                labelBounds.x,
                Math.min(cityX, labelBounds.x + labelBounds.width)
            );
            const labelY = Math.max(
                labelBounds.y,
                Math.min(cityY, labelBounds.y + labelBounds.height)
            );
            const cityLink = makeSvg("line", {
                x1: cityX,
                y1: cityY,
                x2: labelX,
                y2: labelY,
                stroke: markerColor,
                class: "map-city-link"
            });
            cityGroup.insertBefore(cityLink, label);

            const labelBackground = makeSvg("rect", {
                x: labelBounds.x - 1.2,
                y: labelBounds.y - 1.2,
                width: labelBounds.width + 2.4,
                height: labelBounds.height + 2.4,
                rx: 1.2,
                stroke: markerColor,
                class: "map-city-label-bg"
            });
            cityGroup.insertBefore(labelBackground, label);

        });

        cityGroup.setAttribute(
            "visibility",
            "visible"
        );

        routeGroup.setAttribute(
            "visibility",
            "hidden"
        );

        mapHeading.textContent = stateNames[uf] || uf;

        svg.setAttribute(
            "aria-label",
            `${stateNames[uf] || uf}, estado atendido pela BRIZOLLA`
        );

        resetMapButton.hidden = false;

        focusPrButton.hidden = true;

        mapStatus.textContent = cities.length
            ? `Cidades atendidas (${cities.length}): ${cities.map(city =>
                city.concession
                    ? `${city.name} - ${city.concession}`
                    : city.name
            ).join(", ")}.`
            : `Nenhuma cidade cadastrada para ${stateNames[uf] || uf}.`;

        const stateBox = uf === "PR"
            ? paranaBox
            : [
                state.bounds[0] - 16,
                state.bounds[1] - 16,
                state.bounds[2] + 32,
                state.bounds[3] + 32
            ];

        const labelMinX = placedLabelBounds.length
            ? Math.min(...placedLabelBounds.map(bounds => bounds.x)) - 8
            : stateBox[0];
        const labelMinY = placedLabelBounds.length
            ? Math.min(...placedLabelBounds.map(bounds => bounds.y)) - 8
            : stateBox[1];
        const labelMaxX = placedLabelBounds.length
            ? Math.max(...placedLabelBounds.map(bounds => bounds.x + bounds.width)) + 8
            : stateBox[0] + stateBox[2];
        const labelMaxY = placedLabelBounds.length
            ? Math.max(...placedLabelBounds.map(bounds => bounds.y + bounds.height)) + 8
            : stateBox[1] + stateBox[3];
        const focusBox = [
            Math.min(stateBox[0], labelMinX),
            Math.min(stateBox[1], labelMinY),
            Math.max(stateBox[0] + stateBox[2], labelMaxX) -
                Math.min(stateBox[0], labelMinX),
            Math.max(stateBox[1] + stateBox[3], labelMaxY) -
                Math.min(stateBox[1], labelMinY)
        ];

        setViewBox(focusBox);

    }

    function focusParana() {
        if (parana) focusState(parana);
    }


    // =====================================
    // VOLTAR PARA O BRASIL
    // =====================================

    function resetMap() {

        if (!focused) return;

        focused = false;

        paths.forEach(path => {

            path.style.display = "";

        });

        paranaLabel.setAttribute(
            "visibility",
            "visible"
        );

        stateLabelGroup.setAttribute(
            "visibility",
            "visible"
        );

        cityGroup.replaceChildren();

        cityGroup.setAttribute(
            "visibility",
            "hidden"
        );

        routeGroup.setAttribute(
            "visibility",
            "visible"
        );

        mapHeading.textContent = "BRASIL";

        svg.setAttribute(
            "aria-label",
            "Mapa do Brasil"
        );

        resetMapButton.hidden = true;

        focusPrButton.hidden = false;

        mapStatus.textContent =
            "Estados atendidos em destaque no mapa.";

        setViewBox(brazilBox);

    }


    // ATIVAR CONTROLES

    focusPrButton.disabled = false;

    focusPrButton.addEventListener(
        "click",
        focusParana
    );

    resetMapButton.addEventListener(
        "click",
        resetMap
    );

    mapStatus.textContent =
        "Estados atendidos em destaque no mapa.";

}


// =====================================
// CARREGAR MAPA DO IBGE
// =====================================

async function loadMap() {

    try {

        const response = await fetch(IBGE_URL);

        if (!response.ok) {

            throw new Error("Erro ao carregar mapa do IBGE.");

        }

        const geoJSON = await response.json();

        if (
            !Array.isArray(geoJSON.features) ||
            geoJSON.features.length !== 27
        ) {

            throw new Error("Mapa incompleto.");

        }

        const states = convertGeoJSON(geoJSON);

        createMap(states);

    } catch (error) {

        console.error(error);

        mapContainer.textContent =
            "Não foi possível carregar o mapa. " +
            "Verifique sua conexão com a internet.";

        mapStatus.textContent =
            "Rua Santa Bárbara, 742 - Cascavel, Paraná.";

        focusPrButton.disabled = true;

    }

}

loadMap();
