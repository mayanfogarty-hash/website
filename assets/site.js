(function () {
    // Woojer affiliate links.
    // `default` applies to every Woojer affiliate CTA; fill any product key to override individually.
    const WOOJER_AFFILIATE = {
        default: "https://www.woojer.com/?ref=mqmovqwq&utm_medium=affiliate&utm_source=mqmovqwq",
        vest4: "",
        vest4Meta: "",
        strap4: "",
        mat: ""
    };

    const base = location.protocol === "file:" ? "" : "/";
    const file = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    const page = file === "" ? "index.html" : file;

    function trackEvent(eventName, params) {
        try {
            window.dataLayer = window.dataLayer || [];
            const payload = Object.assign({ event: eventName }, params || {});
            window.dataLayer.push(payload);
            if (typeof window.gtag === "function") {
                window.gtag("event", eventName, params || {});
            }
        } catch (e) {}
    }

    const SOCIAL_LINKS = [
        {
            id: "facebook",
            label: "Facebook",
            handle: "Maximize Your Tech",
            url: "https://www.facebook.com/profile.php?id=61580346520121",
            icon: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>'
        },
        {
            id: "instagram",
            label: "Instagram",
            handle: "@maximizeyourtech",
            url: "https://www.instagram.com/maximizeyourtech/",
            icon: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>'
        },
        {
            id: "threads",
            label: "Threads",
            handle: "@maximizeyourtech",
            url: "https://www.threads.com/@maximizeyourtech",
            icon: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12a7 7 0 1 0-2.5 5.4"/><path d="M15.8 11.4c-.2-2.2-1.6-3.4-3.7-3.4-1.8 0-3.1.8-3.6 2.1"/><path d="M15.8 11.4c.1 1.6-.4 3.4-1.7 4.3-1.1.8-2.9.9-4.1.2-1.1-.6-1.5-1.9-1-2.9.6-1.1 2-1.6 3.7-1.4 1.3.1 2.4.5 3.1 1.1.9.8 1.5 1.9 1.5 3.2 0 2.9-2.2 4.6-5.4 4.6-3.9 0-6.9-2.9-6.9-7.5S8.1 4.5 12 4.5c3.5 0 6.1 2 6.8 5.2"/></svg>'
        }
    ];

    const links = [
        ["index.html", "Home"],
        ["delivery.html", "Tech delivery"],
        ["access.html", "Event access"],
        ["goods.html", "Made goods"],
        ["computers.html", "Computers"],
        ["woojer.html", "Woojer"],
        ["work.html", "Work"],
        ["about.html", "About"]
    ];

    const header = document.getElementById("site-header");
    if (header) {
        const items = links.map(function (item) {
            const current = item[0] === page ? ' aria-current="page"' : "";
            return '<li><a href="' + base + item[0] + '"' + current + ">" + item[1] + "</a></li>";
        }).join("");

        header.innerHTML =
            '<div class="site-header-inner">' +
                '<a class="wordmark" href="' + base + 'index.html"><span class="wordmark-mark" aria-hidden="true"></span>Maximize Your Tech</a>' +
                '<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav">Menu</button>' +
                '<ul class="nav-links" id="site-nav">' +
                    items +
                    '<li><a class="button" href="' + base + 'contact.html#quote">Request a quote</a></li>' +
                "</ul>" +
            "</div>";

        const toggle = header.querySelector(".nav-toggle");
        const nav = header.querySelector(".nav-links");
        toggle.addEventListener("click", function () {
            const open = nav.classList.toggle("is-open");
            toggle.setAttribute("aria-expanded", open ? "true" : "false");
        });
    }

    const footer = document.getElementById("site-footer");
    if (footer) {
        const socialHtml = SOCIAL_LINKS.map(function (s) {
            return '<a class="social-link" href="' + s.url + '" target="_blank" rel="noopener noreferrer" data-social="' + s.id + '" aria-label="' + s.label + ' (' + s.handle + ')">' +
                s.icon + "<span>" + s.label + "</span></a>";
        }).join("");

        footer.innerHTML =
            '<div class="site-footer-inner">' +
                "<div>" +
                    "<h2>Shop</h2>" +
                    "<p>Maximize Your Tech, LLC<br>560 Mc Call Way<br>Philomath, OR 97370</p>" +
                    '<p><a href="mailto:mayan.fogarty@maximizeyourtech.com">mayan.fogarty@maximizeyourtech.com</a></p>' +
                    '<div class="social-row" aria-label="Social media">' + socialHtml + "</div>" +
                "</div>" +
                "<div>" +
                    "<h2>Hours</h2>" +
                    '<ul class="hours">' +
                        "<li><span>Mon–Thu</span><span>9:00 a.m.–3:00 p.m.</span></li>" +
                        "<li><span>Fri</span><span>9:00 a.m.–12:00 p.m.</span></li>" +
                        "<li><span>Sat–Sun</span><span>Closed</span></li>" +
                    "</ul>" +
                "</div>" +
            "</div>" +
            '<div class="site-footer-note">' +
                '<p class="fine">Privacy &amp; affiliate disclosure: This site uses Google Tag to measure traffic and earns commissions on qualifying Woojer affiliate purchases at no extra cost to you. Quote forms send your request directly to the shop via Web3Forms and are not stored in a database on this site.</p>' +
                '<p class="site-footer-links">' +
                    '<a href="' + base + 'woojer.html">Woojer haptics</a> · ' +
                    '<a href="' + base + 'contact.html#quote">Request a quote</a> · ' +
                    '<a href="' + base + 'llms.txt">llms.txt</a>' +
                "</p>" +
            "</div>";
    }

    function field(label, name, type, required, bare) {
        const req = required ? " required" : "";
        const auto = name === "name" ? ' autocomplete="name"' : (name === "email" ? ' autocomplete="email"' : "");
        const control = '<label for="' + name + '">' + label + "</label>" +
            '<input id="' + name + '" name="' + name + '" type="' + type + '"' + req + auto + ">";
        return bare ? control : "<div>" + control + "</div>";
    }

    const affiliateLinks = document.querySelectorAll("[data-woojer-link]");
    if (affiliateLinks.length) {
        affiliateLinks.forEach(function (anchor) {
            const key = anchor.getAttribute("data-woojer-link") || "default";
            const url = (WOOJER_AFFILIATE[key] || WOOJER_AFFILIATE.default || "").trim();
            if (url) {
                anchor.setAttribute("href", url);
                anchor.setAttribute("target", "_blank");
                anchor.setAttribute("rel", "sponsored noopener noreferrer");
            }
            anchor.addEventListener("click", function () {
                trackEvent("woojer_affiliate_click", {
                    product: key,
                    source_page: page,
                    link_text: (anchor.textContent || "").trim(),
                    destination_url: anchor.getAttribute("href") || ""
                });
            });
        });
    }

    document.querySelectorAll("[data-copy-code]").forEach(function (btn) {
        btn.addEventListener("click", function () {
            const code = btn.getAttribute("data-copy-code") || "";
            if (!code) return;
            trackEvent("woojer_coupon_copy", {
                coupon_code: code,
                source_page: page
            });
            const original = btn.textContent;
            function confirmCopy() {
                btn.textContent = "Copied!";
                btn.classList.add("is-copied");
                setTimeout(function () {
                    btn.textContent = original;
                    btn.classList.remove("is-copied");
                }, 2200);
            }
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(code).then(confirmCopy, function () {
                    fallbackCopy(code, confirmCopy);
                });
            } else {
                fallbackCopy(code, confirmCopy);
            }
        });
    });

    function fallbackCopy(text, done) {
        const area = document.createElement("textarea");
        area.value = text;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        try { document.execCommand("copy"); } catch (e) {}
        document.body.removeChild(area);
        done();
    }

    document.querySelectorAll("[data-social]").forEach(function (anchor) {
        anchor.addEventListener("click", function () {
            trackEvent("social_link_click", {
                platform: anchor.getAttribute("data-social") || "",
                source_page: page
            });
        });
    });

    const submittedSummary = document.getElementById("submitted-summary");
    if (submittedSummary) {
        try {
            const raw = sessionStorage.getItem("myt_last_quote");
            if (raw) {
                const saved = JSON.parse(raw);
                if (saved && (saved.name || saved.offer)) {
                    const parts = [];
                    parts.push(saved.name ? "Thanks, " + saved.name + " —" : "Thanks —");
                    parts.push(
                        saved.offer
                            ? "we’ve received your request for " + saved.offer + "."
                            : "we’ve received your request."
                    );
                    submittedSummary.textContent = parts.join(" ");
                    submittedSummary.hidden = false;
                }
            }
        } catch (e) {}
    }

    const BUSINESS_EMAIL = "mayan.fogarty@maximizeyourtech.com";
    const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
    const WEB3FORMS_ACCESS_KEY = "aedc6cba-697d-4996-bf6c-74a3c98ac987";
    // Optional: set a separate file-upload endpoint (e.g. Forminit or Basin) for free direct file attachments.
    // Defaults to Web3Forms (supports direct file attachments on Web3Forms Pro).
    const GOODS_UPLOAD_ENDPOINT = WEB3FORMS_ENDPOINT;
    const THANK_YOU_URL = "https://maximizeyourtech.com/request-submitted.html";

    function showFormError(statusEl, messageText) {
        statusEl.className = "form-status is-error";
        statusEl.textContent = "";
        statusEl.appendChild(document.createTextNode(messageText + " "));
        const link = document.createElement("a");
        link.href = "mailto:" + BUSINESS_EMAIL;
        link.textContent = BUSINESS_EMAIL;
        statusEl.appendChild(link);
        statusEl.appendChild(document.createTextNode("."));
        statusEl.hidden = false;
    }

    const mount = document.getElementById("quote-mount");
    if (mount) {
        mount.innerHTML =
            '<form class="quote-form" method="post" action="' + WEB3FORMS_ENDPOINT + '">' +
                '<input type="hidden" name="access_key" value="' + WEB3FORMS_ACCESS_KEY + '">' +
                '<input type="hidden" name="from_name" value="Maximize Your Tech Website">' +
                '<input type="hidden" name="subject" value="Quote request — Maximize Your Tech">' +
                '<input type="hidden" name="redirect" value="' + THANK_YOU_URL + '">' +
                '<input type="checkbox" name="botcheck" class="hp-field" tabindex="-1" aria-hidden="true">' +
                '<div class="form-grid">' +
                    field("Name", "name", "text", true, false) +
                    field("Email", "email", "email", true, false) +
                    '<div><label for="offer">Offer</label><select id="offer" name="offer" required>' +
                        '<option value="">Choose one</option>' +
                        '<option value="delivery">Tech delivery &amp; onsite setup</option>' +
                        '<option value="captions">Live room captions</option>' +
                        '<option value="stream">Live stream</option>' +
                        '<option value="video">Caption a finished video</option>' +
                        '<option value="goods">Print, engraving, or a mark</option>' +
                        '<option value="computer">Computer build or upgrade</option>' +
                        '<option value="woojer">Woojer haptics (general or bulk order)</option>' +
                        '<option value="woojer-vest">Woojer Vest 4 / Made for Meta</option>' +
                        '<option value="woojer-strap">Woojer Strap 4</option>' +
                        '<option value="woojer-mat">Woojer Mat / Mat Plus / Mat Pro</option>' +
                        '<option value="other">Something else</option>' +
                    "</select></div>" +
                    field("Date needed", "date", "date", false, false) +
                    '<div class="full">' + field("Place", "place", "text", false, true) + "</div>" +
                    '<div class="full"><label for="details">What you need</label>' +
                        '<textarea id="details" name="details" required></textarea></div>' +
                    '<div class="full form-actions">' +
                        '<button class="button" type="submit">Send request</button>' +
                        '<p class="form-status" role="status" aria-live="polite" hidden></p>' +
                    "</div>" +
                "</div>" +
            "</form>";

        const form = mount.querySelector("form");
        const select = form.querySelector("[name=offer]");
        const submitBtn = form.querySelector('button[type="submit"]');
        const statusEl = form.querySelector(".form-status");
        const subjectInput = form.querySelector('input[name="subject"]');
        const botcheckInput = form.querySelector('input[name="botcheck"]');

        const allowed = {
            delivery: true,
            captions: true,
            stream: true,
            video: true,
            goods: true,
            computer: true,
            woojer: true,
            "woojer-vest": true,
            "woojer-strap": true,
            "woojer-mat": true,
            other: true
        };
        const requested = new URLSearchParams(location.search).get("offer");
        if (requested && allowed[requested]) select.value = requested;

        form.addEventListener("submit", async function (event) {
            event.preventDefault();

            if (form.checkValidity && !form.checkValidity()) {
                form.reportValidity();
                return;
            }

            if (botcheckInput && botcheckInput.checked) {
                location.assign(base + "request-submitted.html");
                return;
            }

            const data = new FormData(form);
            const nameVal = String(data.get("name") || "").trim();
            const emailVal = String(data.get("email") || "").trim();
            const offerValue = String(data.get("offer") || "");
            const offerLabel = select.options[select.selectedIndex]
                ? select.options[select.selectedIndex].text
                : offerValue;
            const subjectLine = "Quote — " + offerLabel;

            if (subjectInput) subjectInput.value = subjectLine;

            const originalLabel = submitBtn.textContent;
            submitBtn.disabled = true;
            submitBtn.textContent = "Sending request…";
            statusEl.hidden = true;
            statusEl.textContent = "";

            const payload = {
                access_key: WEB3FORMS_ACCESS_KEY,
                subject: subjectLine,
                from_name: "Maximize Your Tech Website",
                replyto: emailVal,
                name: nameVal,
                email: emailVal,
                offer: offerLabel,
                date_needed: String(data.get("date") || "").trim() || "Not set",
                place: String(data.get("place") || "").trim() || "Not set",
                message: String(data.get("details") || "").trim(),
                source_page: page
            };

            try {
                const response = await fetch(WEB3FORMS_ENDPOINT, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Accept": "application/json"
                    },
                    body: JSON.stringify(payload)
                });

                let result = null;
                try {
                    result = await response.json();
                } catch (e) {}

                if (response.ok && result && result.success === true) {
                    trackEvent("quote_request_submit", {
                        offer: offerValue,
                        source_page: page
                    });
                    try {
                        sessionStorage.setItem("myt_last_quote", JSON.stringify({
                            name: nameVal,
                            offer: offerLabel
                        }));
                    } catch (e) {}
                    location.assign(base + "request-submitted.html");
                    return;
                }

                showFormError(statusEl, "We couldn’t send your request right now. Please try again or email");
            } catch (err) {
                showFormError(statusEl, "We couldn’t reach the mail service right now. Please check your connection and try again, or email");
            } finally {
                submitBtn.disabled = false;
                submitBtn.textContent = originalLabel;
            }
        });
    }

    const goodsMount = document.getElementById("goods-quote-mount");
    if (goodsMount) {
        const GOODS_CATALOG = {
            vinyl: {
                label: "Vinyl, hats, and mugs",
                sizes: [
                    "Small (up to 4×4 in)",
                    "Medium (up to 6×6 in)",
                    "Large (up to 12×12 in)",
                    "Hat press (one hat)",
                    "Mug press (one mug)",
                    "Custom size"
                ],
                materials: [
                    "Adhesive vinyl (flat surface / decal)",
                    "Heat-transfer vinyl (hat / apparel)",
                    "Mug press transfer",
                    "Customer-supplied blank (hat / mug)",
                    "Shop-supplied blank (hat / mug)",
                    "Other / not sure yet"
                ]
            },
            print: {
                label: "3D printing",
                sizes: [
                    "Medium (up to 6×6 in)",
                    "Large (up to 12×12 in)",
                    "Custom / multi-part run"
                ],
                materials: [
                    "PLA (standard)",
                    "PETG (durable / outdoor)",
                    "TPU (flexible)",
                    "ABS / ASA (heat resistant)",
                    "Other / not sure yet"
                ]
            },
            engrave: {
                label: "Engraving",
                sizes: [
                    "Small (up to 4×4 in)",
                    "Medium (up to 6×6 in)",
                    "Large (up to 12×12 in)",
                    "Custom size"
                ],
                materials: [
                    "Wood",
                    "Acrylic",
                    "Anodized metal",
                    "Glass / ceramic",
                    "Leather",
                    "Customer-supplied object",
                    "Other / not sure yet"
                ]
            }
        };

        const MAX_FILE_BYTES = 5 * 1024 * 1024;

        goodsMount.innerHTML =
            '<form class="quote-form" method="post" action="' + GOODS_UPLOAD_ENDPOINT + '" enctype="multipart/form-data">' +
                '<input type="hidden" name="access_key" value="' + WEB3FORMS_ACCESS_KEY + '">' +
                '<input type="hidden" name="from_name" value="Maximize Your Tech Website">' +
                '<input type="hidden" name="subject" value="Made Goods Quote — Maximize Your Tech">' +
                '<input type="hidden" name="redirect" value="' + THANK_YOU_URL + '">' +
                '<input type="checkbox" name="botcheck" class="hp-field" tabindex="-1" aria-hidden="true">' +
                '<div class="form-grid">' +
                    field("Name", "name", "text", true, false) +
                    field("Email", "email", "email", true, false) +
                    '<div><label for="goods-service">Service</label><select id="goods-service" name="service" required>' +
                        '<option value="vinyl">Vinyl, hats, and mugs</option>' +
                        '<option value="print">3D printing</option>' +
                        '<option value="engrave">Engraving</option>' +
                    "</select></div>" +
                    '<div><label for="goods-size">Size</label><select id="goods-size" name="size" required></select></div>' +
                    '<div><label for="goods-material">Material</label><select id="goods-material" name="material" required></select></div>' +
                    '<div><label for="goods-qty">Quantity</label><input id="goods-qty" name="quantity" type="number" min="1" step="1" value="1"></div>' +
                    '<div><label for="goods-date">Date needed (optional)</label><input id="goods-date" name="date" type="date"></div>' +
                    '<div><label for="goods-link">Design / file link (optional)</label>' +
                        '<input id="goods-link" name="file_link" type="url" placeholder="https://drive.google.com/… or Printables link">' +
                        '<p class="field-hint">Great for large 3D models or shared artwork folders.</p>' +
                    "</div>" +
                    '<div class="full">' +
                        '<label for="goods-file">Attach artwork or 3D file (optional)</label>' +
                        '<div class="file-input-wrap">' +
                            '<input id="goods-file" name="attachment" type="file" accept=".svg,.png,.jpg,.jpeg,.webp,.pdf,.ai,.eps,.dxf,.stl,.obj,.3mf,.step,.stp,.zip">' +
                            '<button type="button" class="file-clear" hidden>Remove file</button>' +
                        "</div>" +
                        '<p class="field-hint" id="goods-file-meta">Accepted: SVG, PNG, JPG, PDF, AI, DXF, STL, OBJ, 3MF, STEP, or ZIP (up to 5 MB).</p>' +
                    "</div>" +
                    '<div class="full"><label for="goods-details">Project details</label>' +
                        '<textarea id="goods-details" name="details" placeholder="Color, finish, custom dimensions, or whether you are supplying the blank…" required></textarea></div>' +
                    '<div class="full form-actions">' +
                        '<button class="button" type="submit">Send Made Goods request</button>' +
                        '<p class="form-status" role="status" aria-live="polite" hidden></p>' +
                    "</div>" +
                "</div>" +
            "</form>";

        const form = goodsMount.querySelector("form");
        const serviceSelect = form.querySelector("#goods-service");
        const sizeSelect = form.querySelector("#goods-size");
        const materialSelect = form.querySelector("#goods-material");
        const fileInput = form.querySelector("#goods-file");
        const fileClearBtn = form.querySelector(".file-clear");
        const fileMetaEl = form.querySelector("#goods-file-meta");
        const submitBtn = form.querySelector('button[type="submit"]');
        const statusEl = form.querySelector(".form-status");
        const subjectInput = form.querySelector('input[name="subject"]');
        const botcheckInput = form.querySelector('input[name="botcheck"]');
        const defaultFileHint = fileMetaEl.textContent;

        function populateSelect(el, items) {
            el.textContent = "";
            items.forEach(function (label) {
                const opt = document.createElement("option");
                opt.value = label;
                opt.textContent = label;
                el.appendChild(opt);
            });
        }

        function syncServiceOptions(serviceKey) {
            const spec = GOODS_CATALOG[serviceKey] || GOODS_CATALOG.vinyl;
            populateSelect(sizeSelect, spec.sizes);
            populateSelect(materialSelect, spec.materials);
        }

        function formatBytes(bytes) {
            if (bytes >= 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(1) + " MB";
            if (bytes >= 1024) return Math.round(bytes / 1024) + " KB";
            return bytes + " B";
        }

        function updateFileMeta() {
            const file = fileInput.files && fileInput.files[0];
            if (file) {
                fileMetaEl.textContent = "Selected: " + file.name + " (" + formatBytes(file.size) + ")";
                fileClearBtn.hidden = false;
            } else {
                fileMetaEl.textContent = defaultFileHint;
                fileClearBtn.hidden = true;
            }
        }

        const requestedService = new URLSearchParams(location.search).get("service");
        if (requestedService && GOODS_CATALOG[requestedService]) {
            serviceSelect.value = requestedService;
        }
        syncServiceOptions(serviceSelect.value);

        serviceSelect.addEventListener("change", function () {
            syncServiceOptions(serviceSelect.value);
        });

        fileInput.addEventListener("change", updateFileMeta);
        fileClearBtn.addEventListener("click", function () {
            fileInput.value = "";
            updateFileMeta();
            statusEl.hidden = true;
        });

        document.querySelectorAll("[data-goods-service]").forEach(function (trigger) {
            trigger.addEventListener("click", function () {
                const key = trigger.getAttribute("data-goods-service");
                if (key && GOODS_CATALOG[key]) {
                    serviceSelect.value = key;
                    syncServiceOptions(key);
                }
            });
        });

        form.addEventListener("submit", async function (event) {
            event.preventDefault();

            if (form.checkValidity && !form.checkValidity()) {
                form.reportValidity();
                return;
            }

            if (botcheckInput && botcheckInput.checked) {
                location.assign(base + "request-submitted.html");
                return;
            }

            const file = fileInput.files && fileInput.files[0];
            if (file && file.size > MAX_FILE_BYTES) {
                showFormError(
                    statusEl,
                    "That file is larger than 5 MB (" + formatBytes(file.size) + "). Remove the file and paste a Google Drive or Dropbox link above, or email it to"
                );
                return;
            }

            const data = new FormData(form);
            const nameVal = String(data.get("name") || "").trim();
            const emailVal = String(data.get("email") || "").trim();
            const serviceKey = String(data.get("service") || "vinyl");
            const serviceLabel = (GOODS_CATALOG[serviceKey] && GOODS_CATALOG[serviceKey].label) || serviceKey;
            const sizeVal = String(data.get("size") || "").trim();
            const materialVal = String(data.get("material") || "").trim();
            const qtyVal = String(data.get("quantity") || "1").trim() || "1";
            const dateVal = String(data.get("date") || "").trim() || "Not set";
            const fileLinkVal = String(data.get("file_link") || "").trim() || "None";
            const detailsVal = String(data.get("details") || "").trim();
            const subjectLine = "Made Goods — " + serviceLabel + " (" + sizeVal + ", " + materialVal + ")";

            if (subjectInput) subjectInput.value = subjectLine;

            const originalLabel = submitBtn.textContent;
            submitBtn.disabled = true;
            submitBtn.textContent = file ? "Uploading & sending…" : "Sending request…";
            statusEl.hidden = true;
            statusEl.textContent = "";

            try {
                let response;
                if (file) {
                    const uploadData = new FormData();
                    if (GOODS_UPLOAD_ENDPOINT === WEB3FORMS_ENDPOINT) {
                        uploadData.append("access_key", WEB3FORMS_ACCESS_KEY);
                        uploadData.append("from_name", "Maximize Your Tech Website");
                        uploadData.append("replyto", emailVal);
                    }
                    uploadData.append("subject", subjectLine);
                    uploadData.append("name", nameVal);
                    uploadData.append("email", emailVal);
                    uploadData.append("service", serviceLabel);
                    uploadData.append("size", sizeVal);
                    uploadData.append("material", materialVal);
                    uploadData.append("quantity", qtyVal);
                    uploadData.append("date_needed", dateVal);
                    uploadData.append("file_link", fileLinkVal);
                    uploadData.append("message", detailsVal);
                    uploadData.append("source_page", page);
                    uploadData.append("attachment", file, file.name);

                    response = await fetch(GOODS_UPLOAD_ENDPOINT, {
                        method: "POST",
                        body: uploadData
                    });
                } else {
                    const payload = {
                        access_key: WEB3FORMS_ACCESS_KEY,
                        subject: subjectLine,
                        from_name: "Maximize Your Tech Website",
                        replyto: emailVal,
                        name: nameVal,
                        email: emailVal,
                        service: serviceLabel,
                        size: sizeVal,
                        material: materialVal,
                        quantity: qtyVal,
                        date_needed: dateVal,
                        file_link: fileLinkVal,
                        message: detailsVal,
                        source_page: page
                    };
                    response = await fetch(WEB3FORMS_ENDPOINT, {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json",
                            "Accept": "application/json"
                        },
                        body: JSON.stringify(payload)
                    });
                }

                let result = null;
                try {
                    result = await response.json();
                } catch (e) {}

                const isSuccess = response.ok && (
                    !result ||
                    result.success === true ||
                    result.success === "true" ||
                    result.ok === true
                );

                if (isSuccess) {
                    trackEvent("goods_quote_request_submit", {
                        service: serviceKey,
                        size: sizeVal,
                        material: materialVal,
                        has_file: Boolean(file),
                        source_page: page
                    });
                    try {
                        sessionStorage.setItem("myt_last_quote", JSON.stringify({
                            name: nameVal,
                            offer: serviceLabel + " (" + sizeVal + " · " + materialVal + ")"
                        }));
                    } catch (e) {}
                    location.assign(base + "request-submitted.html");
                    return;
                }

                const serverMsg = result && typeof result.message === "string" ? result.message : "";
                if (file && /pro|plan|upgrade|attachment|paid|file/i.test(serverMsg)) {
                    showFormError(
                        statusEl,
                        "Direct file attachment isn’t active on the form service yet. Click “Remove file” above and paste a Google Drive or Dropbox link instead, or email your file directly to"
                    );
                } else {
                    showFormError(statusEl, "We couldn’t send your request right now. Please try again or email");
                }
            } catch (err) {
                showFormError(statusEl, "We couldn’t reach the mail service right now. Please check your connection and try again, or email");
            } finally {
                submitBtn.disabled = false;
                submitBtn.textContent = originalLabel;
            }
        });
    }

    function escapeAttr(str) {
        return String(str || "")
            .replace(/&/g, "&amp;")
            .replace(/"/g, "&quot;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;");
    }

    function renderOptionList(options) {
        return options.map(function (opt) {
            const val = typeof opt === "string" ? opt : opt.value;
            const label = typeof opt === "string" ? opt : opt.label;
            return '<option value="' + escapeAttr(val) + '">' + escapeAttr(label) + "</option>";
        }).join("");
    }

    function mountServiceForm(cfg) {
        const container = document.getElementById(cfg.mountId);
        if (!container) return;

        const fieldsHtml = cfg.fields.map(function (f) {
            const id = cfg.formKey + "-" + f.name;
            const wrapClass = f.full ? ' class="full"' : "";
            const req = f.required ? " required" : "";
            const placeholder = f.placeholder ? ' placeholder="' + escapeAttr(f.placeholder) + '"' : "";
            const hint = f.hint ? '<p class="field-hint">' + escapeAttr(f.hint) + "</p>" : "";

            if (f.type === "select") {
                return "<div" + wrapClass + '><label for="' + id + '" data-field-label="' + f.name + '">' + escapeAttr(f.label) + "</label>" +
                    '<select id="' + id + '" name="' + f.name + '"' + req + ">" +
                    renderOptionList(f.options || []) +
                    "</select>" + hint + "</div>";
            }
            if (f.type === "textarea") {
                return "<div" + wrapClass + '><label for="' + id + '">' + escapeAttr(f.label) + "</label>" +
                    '<textarea id="' + id + '" name="' + f.name + '"' + req + placeholder + "></textarea>" + hint + "</div>";
            }
            const extra = (f.min != null ? ' min="' + f.min + '"' : "") +
                (f.step != null ? ' step="' + f.step + '"' : "") +
                (f.value != null ? ' value="' + escapeAttr(f.value) + '"' : "");
            return "<div" + wrapClass + '><label for="' + id + '">' + escapeAttr(f.label) + "</label>" +
                '<input id="' + id + '" name="' + f.name + '" type="' + f.type + '"' + req + placeholder + extra + ">" +
                hint + "</div>";
        }).join("");

        container.innerHTML =
            '<form class="quote-form" method="post" action="' + WEB3FORMS_ENDPOINT + '">' +
                '<input type="hidden" name="access_key" value="' + WEB3FORMS_ACCESS_KEY + '">' +
                '<input type="hidden" name="from_name" value="Maximize Your Tech Website">' +
                '<input type="hidden" name="subject" value="' + escapeAttr(cfg.defaultSubject) + '">' +
                '<input type="hidden" name="redirect" value="' + THANK_YOU_URL + '">' +
                '<input type="checkbox" name="botcheck" class="hp-field" tabindex="-1" aria-hidden="true">' +
                '<div class="form-grid">' +
                    field("Name", "name", "text", true, false) +
                    field("Email", "email", "email", true, false) +
                    fieldsHtml +
                    '<div class="full form-actions">' +
                        '<button class="button" type="submit">' + escapeAttr(cfg.submitLabel) + "</button>" +
                        '<p class="form-status" role="status" aria-live="polite" hidden></p>' +
                    "</div>" +
                "</div>" +
            "</form>";

        const form = container.querySelector("form");
        const submitBtn = form.querySelector('button[type="submit"]');
        const statusEl = form.querySelector(".form-status");
        const subjectInput = form.querySelector('input[name="subject"]');
        const botcheckInput = form.querySelector('input[name="botcheck"]');
        const primarySelect = cfg.primaryField ? form.querySelector('[name="' + cfg.primaryField + '"]') : null;

        function syncDependents() {
            if (!primarySelect || !cfg.dependents) return;
            const spec = cfg.dependents[primarySelect.value];
            if (!spec) return;
            Object.keys(spec).forEach(function (fieldName) {
                const target = form.querySelector('[name="' + fieldName + '"]');
                if (!target) return;
                const def = spec[fieldName];
                const items = Array.isArray(def) ? def : def.options;
                if (!Array.isArray(def) && def.label) {
                    const lbl = form.querySelector('[data-field-label="' + fieldName + '"]');
                    if (lbl) lbl.textContent = def.label;
                }
                target.textContent = "";
                (items || []).forEach(function (item) {
                    const opt = document.createElement("option");
                    opt.value = typeof item === "string" ? item : item.value;
                    opt.textContent = typeof item === "string" ? item : item.label;
                    target.appendChild(opt);
                });
            });
        }

        if (primarySelect) {
            const qp = cfg.queryParam ? new URLSearchParams(location.search).get(cfg.queryParam) : null;
            if (qp) {
                const match = Array.prototype.some.call(primarySelect.options, function (o) { return o.value === qp; });
                if (match) primarySelect.value = qp;
            }
            syncDependents();
            primarySelect.addEventListener("change", syncDependents);

            document.querySelectorAll('[data-preset-form="' + cfg.formKey + '"]').forEach(function (trigger) {
                trigger.addEventListener("click", function () {
                    const val = trigger.getAttribute("data-preset-value");
                    if (!val) return;
                    const match = Array.prototype.some.call(primarySelect.options, function (o) { return o.value === val; });
                    if (match) {
                        primarySelect.value = val;
                        syncDependents();
                    }
                });
            });
        }

        form.addEventListener("submit", async function (event) {
            event.preventDefault();

            if (form.checkValidity && !form.checkValidity()) {
                form.reportValidity();
                return;
            }

            if (botcheckInput && botcheckInput.checked) {
                location.assign(base + "request-submitted.html");
                return;
            }

            const data = new FormData(form);
            const nameVal = String(data.get("name") || "").trim();
            const emailVal = String(data.get("email") || "").trim();

            const values = {};
            const labels = {};
            cfg.fields.forEach(function (f) {
                const raw = String(data.get(f.name) || "").trim();
                values[f.name] = raw || (f.emptyText || "Not set");
                if (f.type === "select") {
                    const el = form.querySelector('[name="' + f.name + '"]');
                    labels[f.name] = (el && el.options[el.selectedIndex]) ? el.options[el.selectedIndex].text : values[f.name];
                } else {
                    labels[f.name] = values[f.name];
                }
            });

            const subjectLine = cfg.buildSubject(values, labels);
            if (subjectInput) subjectInput.value = subjectLine;

            const originalLabel = submitBtn.textContent;
            submitBtn.disabled = true;
            submitBtn.textContent = "Sending request…";
            statusEl.hidden = true;
            statusEl.textContent = "";

            const payload = {
                access_key: WEB3FORMS_ACCESS_KEY,
                subject: subjectLine,
                from_name: "Maximize Your Tech Website",
                replyto: emailVal,
                name: nameVal,
                email: emailVal
            };

            cfg.fields.forEach(function (f) {
                const key = f.payloadKey || f.name;
                payload[key] = f.sendLabel ? labels[f.name] : values[f.name];
            });
            payload.source_page = page;

            try {
                const response = await fetch(WEB3FORMS_ENDPOINT, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Accept": "application/json"
                    },
                    body: JSON.stringify(payload)
                });

                let result = null;
                try {
                    result = await response.json();
                } catch (e) {}

                if (response.ok && result && result.success === true) {
                    trackEvent(cfg.eventName, {
                        primary: primarySelect ? primarySelect.value : "",
                        source_page: page
                    });
                    try {
                        sessionStorage.setItem("myt_last_quote", JSON.stringify({
                            name: nameVal,
                            offer: cfg.buildSummary(values, labels)
                        }));
                    } catch (e) {}
                    location.assign(base + "request-submitted.html");
                    return;
                }

                showFormError(statusEl, "We couldn’t send your request right now. Please try again or email");
            } catch (err) {
                showFormError(statusEl, "We couldn’t reach the mail service right now. Please check your connection and try again, or email");
            } finally {
                submitBtn.disabled = false;
                submitBtn.textContent = originalLabel;
            }
        });
    }

    // 1. Tech Delivery & Setup form (delivery.html)
    mountServiceForm({
        mountId: "delivery-quote-mount",
        formKey: "delivery",
        queryParam: "tier",
        primaryField: "tier",
        defaultSubject: "Tech Delivery Quote — Maximize Your Tech",
        submitLabel: "Send delivery request",
        eventName: "delivery_quote_request_submit",
        fields: [
            {
                name: "tier",
                label: "Delivery tier",
                type: "select",
                required: true,
                sendLabel: true,
                options: [
                    { value: "standard", label: "Standard delivery ($45 + mileage · up to 55\" TV / electronics)" },
                    { value: "truck", label: "Truck delivery ($95 + mileage · 55\"+ TV / oversized)" },
                    { value: "assembly", label: "Onsite assembly & setup ($60/hr)" },
                    { value: "custom", label: "Multi-store or custom run (Quoted)" }
                ]
            },
            {
                name: "store",
                label: "Pickup store / retailer",
                type: "select",
                required: true,
                options: [
                    "Best Buy",
                    "Fred Meyer",
                    "Target",
                    "Walmart",
                    "Costco",
                    "Home Depot",
                    "Multiple stores",
                    "Local shop / private pickup / other"
                ]
            },
            {
                name: "item_size",
                label: "Item / screen size",
                type: "select",
                required: true,
                options: [
                    "TV up to 55\"",
                    "TV 55\"–65\"",
                    "TV 75\"–85\"+",
                    "Computer / monitor / desk setup",
                    "Soundbar / home theater / audio gear",
                    "Multiple boxes / bulky electronics",
                    "Other electronics"
                ]
            },
            {
                name: "onsite_setup",
                label: "Onsite assembly & setup",
                type: "select",
                required: true,
                options: [
                    "Drop-off only (no setup needed)",
                    "Add TV stand assembly & hookup (+$60/hr)",
                    "Add TV wall mounting & cable routing (+$60/hr)",
                    "Add PC / desk / peripheral setup (+$60/hr)",
                    "Add audio / soundbar / console pairing (+$60/hr)"
                ]
            },
            {
                name: "date_needed",
                label: "Preferred date (optional)",
                type: "date"
            },
            {
                name: "destination",
                label: "Delivery city / address",
                type: "text",
                required: true,
                placeholder: "Philomath, Corvallis, Albany, etc."
            },
            {
                name: "details",
                payloadKey: "message",
                label: "Order & pickup details",
                type: "textarea",
                required: true,
                full: true,
                placeholder: "Store city/location, item model, stairs or entry notes, and whether pickup order is already placed…"
            }
        ],
        buildSubject: function (vals, labels) {
            return "Tech Delivery — " + labels.tier + " (" + vals.store + ")";
        },
        buildSummary: function (vals, labels) {
            return labels.tier + " · " + vals.item_size;
        }
    });

    // 2. Event Access form (access.html)
    mountServiceForm({
        mountId: "access-quote-mount",
        formKey: "access",
        queryParam: "service",
        primaryField: "service",
        defaultSubject: "Event Access Quote — Maximize Your Tech",
        submitLabel: "Send event access request",
        eventName: "access_quote_request_submit",
        fields: [
            {
                name: "service",
                label: "Service",
                type: "select",
                required: true,
                sendLabel: true,
                options: [
                    { value: "captions", label: "Live room captions ($60/hr + $0.30/mi)" },
                    { value: "stream", label: "Live stream (Quoted)" },
                    { value: "video", label: "Caption a finished video ($0.80/min)" }
                ]
            },
            {
                name: "format_platform",
                label: "Display / platform",
                type: "select",
                required: true,
                options: []
            },
            {
                name: "duration",
                label: "Estimated length",
                type: "select",
                required: true,
                options: []
            },
            {
                name: "extras",
                label: "Add-ons & delivery",
                type: "select",
                required: true,
                options: []
            },
            {
                name: "event_date",
                label: "Event date or deadline (optional)",
                type: "date"
            },
            {
                name: "venue_or_link",
                label: "Venue location or video link (optional)",
                type: "text",
                placeholder: "Venue address & city, or link to finished video file…"
            },
            {
                name: "details",
                payloadKey: "message",
                label: "Run of show & setup details",
                type: "textarea",
                required: true,
                full: true,
                placeholder: "Schedule, room power & screen placement, cameras/speakers, or video notes…"
            }
        ],
        dependents: {
            captions: {
                format_platform: {
                    label: "Room display setup",
                    options: [
                        "Room TVs / monitors",
                        "Projector / wall screen",
                        "Both TVs & projector",
                        "Need help planning display setup"
                    ]
                },
                duration: {
                    label: "Event length",
                    options: [
                        "Under 2 hours",
                        "Half day (2–4 hours)",
                        "Full day (4–8 hours)",
                        "Multi-day conference or festival"
                    ]
                },
                extras: {
                    label: "Additional needs",
                    options: [
                        "Room captions only",
                        "Room captions + live stream",
                        "Room captions + post-event captioned video"
                    ]
                }
            },
            stream: {
                format_platform: {
                    label: "Streaming platform",
                    options: [
                        "YouTube Live",
                        "Zoom",
                        "Facebook Live / Twitch",
                        "Multiple platforms",
                        "Not sure yet"
                    ]
                },
                duration: {
                    label: "Broadcast length",
                    options: [
                        "Under 2 hours",
                        "Half day (2–4 hours)",
                        "Full day (4–8 hours)",
                        "Multi-day conference or festival"
                    ]
                },
                extras: {
                    label: "Stream package",
                    options: [
                        "Live stream + live captions + recording",
                        "Live stream + recording (no captions)",
                        "Remote stream switching",
                        "Live stream only"
                    ]
                }
            },
            video: {
                format_platform: {
                    label: "Caption format",
                    options: [
                        "Burned-in open captions (always visible)",
                        "Closed captions file (.SRT / .VTT)",
                        "Both open captions & .SRT / .VTT",
                        "Not sure yet"
                    ]
                },
                duration: {
                    label: "Total video length",
                    options: [
                        "Under 15 minutes",
                        "15–60 minutes",
                        "1–2 hours",
                        "Over 2 hours / multiple videos"
                    ]
                },
                extras: {
                    label: "Turnaround",
                    options: [
                        "Standard turnaround",
                        "Rush deadline",
                        "Multiple videos / series"
                    ]
                }
            }
        },
        buildSubject: function (vals, labels) {
            return "Event Access — " + labels.service + " (" + vals.duration + ")";
        },
        buildSummary: function (vals, labels) {
            return labels.service + " · " + vals.format_platform;
        }
    });

    // 3. Computers form (computers.html)
    mountServiceForm({
        mountId: "computer-quote-mount",
        formKey: "computer",
        queryParam: "tier",
        primaryField: "tier",
        defaultSubject: "Computer Quote — Maximize Your Tech",
        submitLabel: "Send computer request",
        eventName: "computer_quote_request_submit",
        fields: [
            {
                name: "tier",
                label: "Build tier or service",
                type: "select",
                required: true,
                sendLabel: true,
                options: [
                    { value: "entry", label: "Entry build (Quoted + $100–$200 assembly)" },
                    { value: "mid", label: "Mid-range build ($1,000–$1,800 + $100–$200 assembly)" },
                    { value: "high", label: "High-end build (Quoted + $100–$200 assembly)" },
                    { value: "upgrade", label: "Hardware upgrade ($50–$100+ labor)" }
                ]
            },
            {
                name: "primary_use",
                label: "Primary use",
                type: "select",
                required: true,
                options: [
                    "Everyday work & home office",
                    "Gaming (1080p / 1440p)",
                    "High-refresh / 4K gaming or VR",
                    "Video editing, 3D, or creative workstation",
                    "Streaming & content creation",
                    "Speed / storage / GPU upgrade on existing PC"
                ]
            },
            {
                name: "platform",
                label: "CPU / GPU preference",
                type: "select",
                required: true,
                options: [
                    "No preference — recommend best value",
                    "AMD CPU + NVIDIA GPU",
                    "AMD CPU + AMD Radeon GPU",
                    "Intel CPU + NVIDIA GPU",
                    "Intel CPU + AMD Radeon GPU",
                    "Upgrading specific part(s) in current PC"
                ]
            },
            {
                name: "budget",
                label: "Target budget",
                type: "select",
                required: true,
                options: [
                    "Not sure yet — quote from parts list",
                    "Under $500 (upgrade / parts swap)",
                    "$800–$1,200",
                    "$1,200–$1,800",
                    "$1,800–$2,500",
                    "$2,500+"
                ]
            },
            {
                name: "parts_status",
                label: "Parts status",
                type: "select",
                required: true,
                options: [
                    "Need Maximize Your Tech to source & quote parts",
                    "I already have some or all parts",
                    "Upgrading my existing computer"
                ]
            },
            {
                name: "date_needed",
                label: "Target date (optional)",
                type: "date"
            },
            {
                name: "parts_link",
                label: "Parts list link (optional)",
                type: "url",
                full: true,
                placeholder: "https://pcpartpicker.com/list/…",
                hint: "If you already started a PCPartPicker list or part link, drop it here."
            },
            {
                name: "details",
                payloadKey: "message",
                label: "Build or upgrade details",
                type: "textarea",
                required: true,
                full: true,
                placeholder: "Games or apps you run, case/color preferences, Wi-Fi/storage needs, or what your current PC struggles with…"
            }
        ],
        buildSubject: function (vals, labels) {
            return "Computer Quote — " + labels.tier + " (" + vals.budget + ")";
        },
        buildSummary: function (vals, labels) {
            return labels.tier + " · " + vals.primary_use;
        }
    });

    // 4. Woojer Haptics form (woojer.html)
    mountServiceForm({
        mountId: "woojer-quote-mount",
        formKey: "woojer",
        queryParam: "model",
        primaryField: "product",
        defaultSubject: "Woojer Quote — Maximize Your Tech",
        submitLabel: "Send Woojer request",
        eventName: "woojer_quote_request_submit",
        fields: [
            {
                name: "product",
                label: "Woojer model",
                type: "select",
                required: true,
                sendLabel: true,
                options: [
                    { value: "vest4", label: "Woojer Vest 4 — Core Black ($479 MSRP)" },
                    { value: "vest4-meta", label: "Woojer Vest 4 — Made for Meta White ($499 MSRP)" },
                    { value: "strap4", label: "Woojer Strap 4 — Core Black / Special Edition ($169 MSRP)" },
                    { value: "mat", label: "Woojer MAT — 6 zones ($999 MSRP)" },
                    { value: "mat-plus", label: "Woojer MAT Plus — 6 zones + 3-layer foam ($1,490 MSRP)" },
                    { value: "mat-pro", label: "Woojer MAT Pro — 12 zones + built-in speakers ($2,990 MSRP)" },
                    { value: "mixed", label: "Mixed lineup / multiple models" }
                ]
            },
            {
                name: "order_type",
                label: "Order type",
                type: "select",
                required: true,
                options: [
                    "Single unit + local setup / advice",
                    "Multi-unit bulk order",
                    "Accessibility program / school / venue",
                    "Local Willamette Valley delivery & hands-on pairing"
                ]
            },
            {
                name: "quantity",
                label: "Quantity",
                type: "number",
                min: 1,
                step: 1,
                value: "1"
            },
            {
                name: "devices",
                label: "Primary setup / devices",
                type: "select",
                required: true,
                options: [
                    "PC / gaming rig",
                    "Console (PlayStation / Xbox / Switch)",
                    "VR headset (Meta Quest / PCVR)",
                    "Phone / music / everyday listening",
                    "TV / home theater / room audio",
                    "Wellness / meditation / recovery",
                    "Accessibility / community event demo"
                ]
            },
            {
                name: "local_setup",
                label: "Local delivery or setup",
                type: "select",
                required: true,
                options: [
                    "Quote / purchase only",
                    "Add local Willamette Valley delivery & pairing",
                    "Need advice on wired vs. Bluetooth setup"
                ]
            },
            {
                name: "date_needed",
                label: "Date needed (optional)",
                type: "date"
            },
            {
                name: "location",
                label: "Location (city / state)",
                type: "text",
                full: true,
                placeholder: "Philomath, Corvallis, Portland, or shipping ZIP…"
            },
            {
                name: "details",
                payloadKey: "message",
                label: "Order or setup details",
                type: "textarea",
                required: true,
                full: true,
                placeholder: "Units/editions needed, headphones or audio gear you want to pair, or event/program timeline…"
            }
        ],
        buildSubject: function (vals, labels) {
            return "Woojer Quote — " + labels.product + " (Qty " + vals.quantity + ")";
        },
        buildSummary: function (vals, labels) {
            return labels.product + " · Qty " + vals.quantity;
        }
    });
})();
