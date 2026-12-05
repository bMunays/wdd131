const WHATSAPP_NUMBER = "263718231136";

const products = [
    {
        name: "DStv HD Decoder",
        category: "decoders",
        price: 15,
        desc: "Single-view HD decoder with smartcard and HDMI cable included.",
        img: "images/dstv.webp"
    },
    {
        name: "StarSat HD Receiver",
        category: "decoders",
        price: 45,
        desc: "Full HD satellite receiver with USB Wi-Fi and dongle support.",
        img: "images/iks.webp"
    },
    {
        name: "4G LTE USB Dongle",
        category: "accessories",
        price: 22,
        desc: "High-speed plug-and-play USB modem compatible with IKS receivers.",
        img: "images/dongle.webp"
    },
    {
        name: "Moreplex HD Decoder",
        category: "decoders",
        price: 40,
        desc: "Compact free-to-air and encrypted HD satellite receiver.",
        img: "images/moreplex.webp"
    },
    {
        name: "Azam TV Decoder",
        category: "decoders",
        price: 42,
        desc: "HD decoder pre-configured for East and Southern African channels.",
        img: "images/azam.webp"
    },
    {
        name: "Universal Replacement Remote",
        category: "accessories",
        price: 10,
        desc: "Pre-programmed remote compatible with DigiSat, MediaStar, and StarSat.",
        img: "images/remote.webp"
    }
];

function renderProducts(filter = "all") {
    const grid = document.querySelector("#product-grid");
    const countLabel = document.querySelector("#item-count");
    if (!grid) return;

    const filtered = filter === "all"
        ? products
        : products.filter(item => item.category === filter);

    countLabel.textContent = `Showing ${filtered.length} item(s)`;

    grid.innerHTML = filtered.map(item => {
        const message = encodeURIComponent(`Hello SignalPro, I would like to order: ${item.name} ($${item.price}).`);
        const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
        return `
            <article class="item-box">
                <div>
                    <img src="${item.img}" alt="${item.name}" width="400" height="260" loading="lazy">
                    <div class="item-meta">
                        <h3>${item.name}</h3>
                        <span class="price">$${item.price}</span>
                    </div>
                    <p>${item.desc}</p>
                </div>
                <a class="action-btn action-primary" href="${waLink}" target="_blank" rel="noopener">Order on WhatsApp</a>
            </article>
        `;
    }).join("");
}

function setupFilters() {
    const buttons = document.querySelectorAll(".filter-btn");
    if (!buttons.length) return;

    const savedFilter = localStorage.getItem("signalpro_filter") || "all";

    buttons.forEach(btn => {
        if (btn.dataset.filter === savedFilter) {
            btn.classList.add("active");
        } else {
            btn.classList.remove("active");
        }

        btn.addEventListener("click", () => {
            buttons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            const selected = btn.dataset.filter;
            localStorage.setItem("signalpro_filter", selected);
            renderProducts(selected);
        });
    });

    renderProducts(savedFilter);
}

function setupNavigation() {
    const menuBtn = document.querySelector("#menu-btn");
    const nav = document.querySelector("#primary-nav");
    if (!menuBtn || !nav) return;

    menuBtn.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", `${isOpen}`);
    });
}

function setupBookingForm() {
    const form = document.querySelector("#booking-form");
    const status = document.querySelector("#form-status");
    if (!form || !status) return;

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const name = document.querySelector("#client-name").value.trim();
        const service = document.querySelector("#service-type").value;
        const suburb = document.querySelector("#suburb").value.trim();

        const previousCount = Number(localStorage.getItem("signalpro_bookings") || 0);
        const newCount = previousCount + 1;
        localStorage.setItem("signalpro_bookings", `${newCount}`);
        const text = encodeURIComponent(`Hello SignalPro, my name is ${name} in ${suburb}. I want to book: ${service}.`);
        status.innerHTML = `Thank you, <strong>${name}</strong>! Request #${newCount} logged. <a href="[https://wa.me/$](https://wa.me/$){WHATSAPP_NUMBER}?text=${text}" target="_blank" rel="noopener">Click here to confirm on WhatsApp</a>.`;
        form.reset();
    });
}

function updateFooter() {
    const yearEl = document.querySelector("#current-year");
    const modifiedEl = document.querySelector("#last-modified");
    if (yearEl) yearEl.textContent = `${new Date().getFullYear()}`;
    if (modifiedEl) modifiedEl.textContent = `Last Modified: ${document.lastModified}`;
}

setupNavigation();
setupFilters();
setupBookingForm();
updateFooter();
