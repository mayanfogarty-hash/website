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
    // Optional: set a separate file-upload endpoint (e.g. Forminit or Basin) for free direct file attachments,
    // or upgrade Web3Forms to Pro, then flip ENABLE_DIRECT_FILE_UPLOAD to true.
    const FILE_UPLOAD_ENDPOINT = WEB3FORMS_ENDPOINT;
    const ENABLE_DIRECT_FILE_UPLOAD = false;
    const THANK_YOU_URL = "https://maximizeyourtech.com/request-submitted.html";
    const MAX_FILE_BYTES = 5 * 1024 * 1024;

    function escapeAttr(str) {
        return String(str || "")
            .replace(/&/g, "&amp;")
            .replace(/"/g, "&quot;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;");
    }

    function formatBytes(bytes) {
        if (bytes >= 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(1) + " MB";
        if (bytes >= 1024) return Math.round(bytes / 1024) + " KB";
        return bytes + " B";
    }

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

    function renderOptionList(options) {
        return (options || []).map(function (opt) {
            const val = typeof opt === "string" ? opt : opt.value;
            const label = typeof opt === "string" ? opt : opt.label;
            return '<option value="' + escapeAttr(val) + '">' + escapeAttr(label) + "</option>";
        }).join("");
    }

    function renderFieldsHtml(fields, prefix) {
        return fields.map(function (f) {
            if (f.type === "file" && !ENABLE_DIRECT_FILE_UPLOAD) return "";
            const id = prefix + "-" + f.name;
            const wrapClass = f.full ? ' class="full"' : "";
            const req = f.required ? " required" : "";
            const placeholder = f.placeholder ? ' placeholder="' + escapeAttr(f.placeholder) + '"' : "";
            const hint = f.hint ? '<p class="field-hint">' + escapeAttr(f.hint) + "</p>" : "";

            if (f.type === "select") {
                return "<div" + wrapClass + '><label for="' + id + '" data-field-label="' + f.name + '">' + escapeAttr(f.label) + "</label>" +
                    '<select id="' + id + '" name="' + f.name + '"' + req + ">" +
                    renderOptionList(f.options) +
                    "</select>" + hint + "</div>";
            }
            if (f.type === "textarea") {
                return "<div" + wrapClass + '><label for="' + id + '">' + escapeAttr(f.label) + "</label>" +
                    '<textarea id="' + id + '" name="' + f.name + '"' + req + placeholder + "></textarea>" + hint + "</div>";
            }
            if (f.type === "file") {
                const accept = f.accept ? ' accept="' + escapeAttr(f.accept) + '"' : "";
                return "<div" + wrapClass + '><label for="' + id + '">' + escapeAttr(f.label) + "</label>" +
                    '<div class="file-input-wrap">' +
                        '<input id="' + id + '" name="' + f.name + '" type="file"' + accept + ">" +
                        '<button type="button" class="file-clear" hidden>Remove file</button>' +
                    "</div>" +
                    '<p class="field-hint" data-file-meta="' + f.name + '">' + escapeAttr(f.hint || "Up to 5 MB.") + "</p>" +
                "</div>";
            }
            const extra = (f.min != null ? ' min="' + f.min + '"' : "") +
                (f.step != null ? ' step="' + f.step + '"' : "") +
                (f.value != null ? ' value="' + escapeAttr(f.value) + '"' : "") +
                (f.autocomplete ? ' autocomplete="' + escapeAttr(f.autocomplete) + '"' : "");
            return "<div" + wrapClass + '><label for="' + id + '">' + escapeAttr(f.label) + "</label>" +
                '<input id="' + id + '" name="' + f.name + '" type="' + f.type + '"' + req + placeholder + extra + ">" +
                hint + "</div>";
        }).join("");
    }

    function wireFileInputs(root, statusEl) {
        root.querySelectorAll('input[type="file"]').forEach(function (fileInput) {
            const name = fileInput.getAttribute("name") || "attachment";
            const wrap = fileInput.closest(".file-input-wrap");
            const clearBtn = wrap ? wrap.querySelector(".file-clear") : null;
            const metaEl = root.querySelector('[data-file-meta="' + name + '"]');
            const defaultHint = metaEl ? metaEl.textContent : "";

            function syncMeta() {
                const file = fileInput.files && fileInput.files[0];
                if (file) {
                    if (metaEl) metaEl.textContent = "Selected: " + file.name + " (" + formatBytes(file.size) + ")";
                    if (clearBtn) clearBtn.hidden = false;
                } else {
                    if (metaEl) metaEl.textContent = defaultHint;
                    if (clearBtn) clearBtn.hidden = true;
                }
            }

            fileInput.addEventListener("change", syncMeta);
            if (clearBtn) {
                clearBtn.addEventListener("click", function () {
                    fileInput.value = "";
                    syncMeta();
                    if (statusEl) statusEl.hidden = true;
                });
            }
        });
    }

    function syncDependentFields(root, cfg) {
        if (!cfg || !cfg.primaryField || !cfg.dependents) return;
        const primarySelect = root.querySelector('[name="' + cfg.primaryField + '"]');
        if (!primarySelect) return;
        const spec = cfg.dependents[primarySelect.value];
        if (!spec) return;
        Object.keys(spec).forEach(function (fieldName) {
            const target = root.querySelector('[name="' + fieldName + '"]');
            if (!target) return;
            const def = spec[fieldName];
            const items = Array.isArray(def) ? def : def.options;
            if (!Array.isArray(def) && def.label) {
                const lbl = root.querySelector('[data-field-label="' + fieldName + '"]');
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

    async function submitWeb3Form(opts) {
        const form = opts.form;
        const submitBtn = opts.submitBtn;
        const statusEl = opts.statusEl;
        const subjectInput = opts.subjectInput;
        const botcheckInput = opts.botcheckInput;
        const fields = opts.fields;

        if (form.checkValidity && !form.checkValidity()) {
            form.reportValidity();
            return;
        }

        if (botcheckInput && botcheckInput.checked) {
            location.assign(base + "request-submitted.html");
            return;
        }

        const fileInput = form.querySelector('input[type="file"]');
        const file = fileInput && fileInput.files && fileInput.files[0] ? fileInput.files[0] : null;
        if (file && file.size > MAX_FILE_BYTES) {
            showFormError(
                statusEl,
                "That file is larger than 5 MB (" + formatBytes(file.size) + "). Remove the file and paste a Google Drive or Dropbox link instead, or email it to"
            );
            return;
        }

        const data = new FormData(form);
        const nameVal = String(data.get("name") || "").trim();
        const emailVal = String(data.get("email") || "").trim();
        const phoneVal = String(data.get("phone") || "").trim() || "Not provided";

        const values = {};
        const labels = {};
        fields.forEach(function (f) {
            if (f.type === "file") return;
            const raw = String(data.get(f.name) || "").trim();
            values[f.name] = raw || (f.emptyText || "Not set");
            if (f.type === "select") {
                const el = form.querySelector('[name="' + f.name + '"]');
                labels[f.name] = (el && el.options[el.selectedIndex]) ? el.options[el.selectedIndex].text : values[f.name];
            } else {
                labels[f.name] = values[f.name];
            }
        });

        const subjectLine = opts.buildSubject(values, labels);
        if (subjectInput) subjectInput.value = subjectLine;

        const originalLabel = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = file ? "Uploading & sending…" : "Sending request…";
        statusEl.hidden = true;
        statusEl.textContent = "";

        const flatFields = {
            name: nameVal,
            email: emailVal,
            phone: phoneVal
        };
        if (opts.extraPayload) {
            Object.keys(opts.extraPayload).forEach(function (k) {
                flatFields[k] = opts.extraPayload[k];
            });
        }
        fields.forEach(function (f) {
            if (f.type === "file") return;
            const key = f.payloadKey || f.name;
            flatFields[key] = f.sendLabel ? labels[f.name] : values[f.name];
        });
        flatFields.source_page = page;

        try {
            let response;
            if (file) {
                const uploadData = new FormData();
                if (FILE_UPLOAD_ENDPOINT === WEB3FORMS_ENDPOINT) {
                    uploadData.append("access_key", WEB3FORMS_ACCESS_KEY);
                    uploadData.append("from_name", "Maximize Your Tech Website");
                    uploadData.append("replyto", emailVal);
                }
                uploadData.append("subject", subjectLine);
                Object.keys(flatFields).forEach(function (k) {
                    uploadData.append(k, flatFields[k]);
                });
                uploadData.append("attachment", file, file.name);

                response = await fetch(FILE_UPLOAD_ENDPOINT, {
                    method: "POST",
                    body: uploadData
                });
            } else {
                const payload = Object.assign({
                    access_key: WEB3FORMS_ACCESS_KEY,
                    subject: subjectLine,
                    from_name: "Maximize Your Tech Website",
                    replyto: emailVal
                }, flatFields);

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
                trackEvent(opts.eventName, Object.assign({
                    has_file: Boolean(file),
                    source_page: page
                }, opts.eventParams ? opts.eventParams(values, labels) : {}));
                try {
                    sessionStorage.setItem("myt_last_quote", JSON.stringify({
                        name: nameVal,
                        offer: opts.buildSummary(values, labels)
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
    }

    const SERVICE_SPECS = {
        goods: {
            mountId: "goods-quote-mount",
            formKey: "goods",
            queryParam: "service",
            primaryField: "service",
            defaultSubject: "Made Goods Quote — Maximize Your Tech",
            submitLabel: "Send Made Goods request",
            eventName: "goods_quote_request_submit",
            fields: [
                {
                    name: "service",
                    label: "Service",
                    type: "select",
                    required: true,
                    sendLabel: true,
                    options: [
                        { value: "vinyl", label: "Vinyl, hats, and mugs" },
                        { value: "print", label: "3D printing" },
                        { value: "engrave", label: "Engraving" }
                    ]
                },
                {
                    name: "size",
                    label: "Size",
                    type: "select",
                    required: true,
                    options: []
                },
                {
                    name: "material",
                    label: "Material",
                    type: "select",
                    required: true,
                    options: []
                },
                {
                    name: "quantity",
                    label: "Quantity",
                    type: "number",
                    min: 1,
                    step: 1,
                    value: "1",
                    emptyText: "1"
                },
                {
                    name: "color_finish",
                    label: "Color or finish (optional)",
                    type: "text",
                    placeholder: "e.g. Matte black, white, natural wood, clear acrylic…"
                },
                {
                    name: "handoff",
                    label: "Pickup or delivery",
                    type: "select",
                    required: true,
                    options: [
                        "Shop pickup in Philomath",
                        "Local Willamette Valley delivery",
                        "Shipping"
                    ]
                },
                {
                    name: "date_needed",
                    label: "Date needed (optional)",
                    type: "date"
                },
                {
                    name: "file_link",
                    label: "Design / file link (optional)",
                    type: "url",
                    full: true,
                    placeholder: "https://drive.google.com/… or Dropbox / Printables link",
                    hint: "Paste a Google Drive, Dropbox, iCloud, or Printables link — or reply with your artwork/3D file once we confirm."
                },
                {
                    name: "attachment",
                    label: "Attach artwork or 3D file (optional)",
                    type: "file",
                    full: true,
                    accept: ".svg,.png,.jpg,.jpeg,.webp,.pdf,.ai,.eps,.dxf,.stl,.obj,.3mf,.step,.stp,.zip",
                    hint: "Accepted: SVG, PNG, JPG, PDF, AI, DXF, STL, OBJ, 3MF, STEP, or ZIP (up to 5 MB)."
                },
                {
                    name: "details",
                    payloadKey: "message",
                    label: "Project details",
                    type: "textarea",
                    required: true,
                    full: true,
                    placeholder: "Custom dimensions, placement, whether you are supplying the blank, or special notes…"
                }
            ],
            dependents: {
                vinyl: {
                    size: [
                        "Small (up to 4×4 in)",
                        "Medium (up to 6×6 in)",
                        "Large (up to 12×12 in)",
                        "Hat press (one hat)",
                        "Mug press (one mug)",
                        "Custom size"
                    ],
                    material: [
                        "Adhesive vinyl (flat surface / decal)",
                        "Heat-transfer vinyl (hat / apparel)",
                        "Mug press transfer",
                        "Customer-supplied blank (hat / mug)",
                        "Shop-supplied blank (hat / mug)",
                        "Other / not sure yet"
                    ]
                },
                print: {
                    size: [
                        "Medium (up to 6×6 in)",
                        "Large (up to 12×12 in)",
                        "Custom / multi-part run"
                    ],
                    material: [
                        "PLA (standard)",
                        "PETG (durable / outdoor)",
                        "TPU (flexible)",
                        "ABS / ASA (heat resistant)",
                        "Other / not sure yet"
                    ]
                },
                engrave: {
                    size: [
                        "Small (up to 4×4 in)",
                        "Medium (up to 6×6 in)",
                        "Large (up to 12×12 in)",
                        "Custom size"
                    ],
                    material: [
                        "Wood",
                        "Acrylic",
                        "Anodized metal",
                        "Glass / ceramic",
                        "Leather",
                        "Customer-supplied object",
                        "Other / not sure yet"
                    ]
                }
            },
            buildSubject: function (vals, labels) {
                return "Made Goods — " + labels.service + " (" + vals.size + ", " + vals.material + ")";
            },
            buildSummary: function (vals, labels) {
                return labels.service + " (" + vals.size + " · " + vals.material + ")";
            }
        },

        delivery: {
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
                        { value: "truck", label: "Truck delivery ($95 + mileage · over 55\" TV / oversized)" },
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
                        "TV 56\"–65\"",
                        "TV 75\"–85\"+",
                        "Computer / monitor / desk setup",
                        "Soundbar / home theater / audio gear",
                        "Multiple boxes / bulky electronics",
                        "Other electronics"
                    ]
                },
                {
                    name: "dropoff_type",
                    label: "Drop-off type",
                    type: "select",
                    required: true,
                    options: [
                        "Inside room drop-off",
                        "Curbside drop-off",
                        "Upstairs / stairs involved",
                        "Two-person heavy carry"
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
                    name: "order_number",
                    label: "Store location or pickup order # (optional)",
                    type: "text",
                    full: true,
                    placeholder: "e.g. Salem Best Buy · Order #12345"
                },
                {
                    name: "attachment",
                    label: "Attach receipt or pickup barcode (optional)",
                    type: "file",
                    full: true,
                    accept: ".png,.jpg,.jpeg,.webp,.pdf",
                    hint: "Accepted: PNG, JPG, or PDF (up to 5 MB)."
                },
                {
                    name: "details",
                    payloadKey: "message",
                    label: "Order & pickup details",
                    type: "textarea",
                    required: true,
                    full: true,
                    placeholder: "Item model(s), store pickup window, parking/stairs notes, or wall-mount details…"
                }
            ],
            buildSubject: function (vals, labels) {
                return "Tech Delivery — " + labels.tier + " (" + vals.store + ")";
            },
            buildSummary: function (vals, labels) {
                return labels.tier + " · " + vals.item_size;
            }
        },

        access: {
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
                    name: "venue_setup",
                    label: "Venue & audio setup",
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
                    label: "Venue address or video share link (optional)",
                    type: "text",
                    placeholder: "Venue address & city, or Google Drive / Dropbox link…"
                },
                {
                    name: "attachment",
                    label: "Attach run-of-show or sample file (optional)",
                    type: "file",
                    full: true,
                    accept: ".pdf,.doc,.docx,.txt,.png,.jpg,.jpeg,.mp4,.mov,.srt,.vtt,.zip",
                    hint: "Accepted: PDF, DOC, TXT, image, SRT/VTT, or small clip (up to 5 MB; use the link field above for full videos)."
                },
                {
                    name: "details",
                    payloadKey: "message",
                    label: "Run of show & setup details",
                    type: "textarea",
                    required: true,
                    full: true,
                    placeholder: "Schedule, screen placement, cameras/speakers on stage, or captioning notes…"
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
                    venue_setup: {
                        label: "Venue power & audio feed",
                        options: [
                            "PA / soundboard audio feed + power available",
                            "Need room microphone + power",
                            "Power available — not sure on audio",
                            "Need help checking venue setup"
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
                    venue_setup: {
                        label: "Session mode",
                        options: [
                            "On-site at venue",
                            "Remote switching session",
                            "Hybrid (on-site + remote guests)"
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
                    venue_setup: {
                        label: "Audio quality",
                        options: [
                            "Clear single or few speakers",
                            "Panel / multiple speakers",
                            "Live room recording / background noise",
                            "Not sure — please review"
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
        },

        computer: {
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
                    name: "memory_or_part",
                    label: "Memory & storage",
                    type: "select",
                    required: true,
                    options: []
                },
                {
                    name: "cooling_or_handoff",
                    label: "Cooling & case size",
                    type: "select",
                    required: true,
                    options: []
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
                    placeholder: "https://pcpartpicker.com/list/…",
                    hint: "Drop a PCPartPicker or part link if you have one."
                },
                {
                    name: "attachment",
                    label: "Attach parts list or PC spec screenshot (optional)",
                    type: "file",
                    full: true,
                    accept: ".pdf,.png,.jpg,.jpeg,.webp,.txt,.csv",
                    hint: "Accepted: PDF, PNG, JPG, TXT, or CSV (up to 5 MB)."
                },
                {
                    name: "details",
                    payloadKey: "message",
                    label: "Build or upgrade details",
                    type: "textarea",
                    required: true,
                    full: true,
                    placeholder: "Games or apps you run, case/color preferences, Wi-Fi/Bluetooth needs, or what your current PC struggles with…"
                }
            ],
            dependents: {
                entry: {
                    memory_or_part: {
                        label: "Memory & storage",
                        options: [
                            "16GB DDR5 · 1TB NVMe SSD",
                            "32GB DDR5 · 1TB NVMe SSD",
                            "32GB DDR5 · 2TB NVMe SSD",
                            "Recommend best fit"
                        ]
                    },
                    cooling_or_handoff: {
                        label: "Cooling & case size",
                        options: [
                            "Air cooler · Mid-tower",
                            "Liquid cooler · Mid-tower",
                            "Compact / quiet build",
                            "Recommend best fit"
                        ]
                    }
                },
                mid: {
                    memory_or_part: {
                        label: "Memory & storage",
                        options: [
                            "32GB DDR5 · 1TB NVMe SSD",
                            "32GB DDR5 · 2TB NVMe SSD",
                            "64GB DDR5 · 2TB+ NVMe SSD",
                            "Recommend best fit"
                        ]
                    },
                    cooling_or_handoff: {
                        label: "Cooling & case size",
                        options: [
                            "Liquid cooler · Mid-tower",
                            "Air cooler · Mid-tower",
                            "Full-tower · Maximum airflow",
                            "Recommend best fit"
                        ]
                    }
                },
                high: {
                    memory_or_part: {
                        label: "Memory & storage",
                        options: [
                            "32GB DDR5 · 2TB Gen 5 NVMe",
                            "64GB DDR5 · 2TB–4TB Gen 5 NVMe",
                            "96GB+ DDR5 · Multi-drive workstation",
                            "Recommend best fit"
                        ]
                    },
                    cooling_or_handoff: {
                        label: "Cooling & case size",
                        options: [
                            "360mm liquid cooler · Full tower",
                            "280mm / 360mm liquid cooler · Mid-tower",
                            "Premium air cooler · Mid/Full tower",
                            "Recommend best fit"
                        ]
                    }
                },
                upgrade: {
                    memory_or_part: {
                        label: "Part(s) to upgrade",
                        options: [
                            "GPU / graphics card",
                            "CPU / processor",
                            "RAM / memory",
                            "SSD / storage",
                            "Power supply / cooling",
                            "Motherboard / case swap",
                            "Multiple parts / not sure yet"
                        ]
                    },
                    cooling_or_handoff: {
                        label: "Machine handoff",
                        options: [
                            "Drop off at Philomath shop",
                            "Local pickup & drop-off delivery",
                            "Not sure yet"
                        ]
                    }
                }
            },
            buildSubject: function (vals, labels) {
                return "Computer Quote — " + labels.tier + " (" + vals.budget + ")";
            },
            buildSummary: function (vals, labels) {
                return labels.tier + " · " + vals.primary_use;
            }
        },

        woojer: {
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
                        { value: "strap4", label: "Woojer Strap 4 — Core Black ($169 MSRP)" },
                        { value: "strap4-cod", label: "Woojer Strap 4 — Call of Duty: Black Ops 7 ($169 MSRP)" },
                        { value: "strap4-fortnite", label: "Woojer Strap 4 — Fortnite Edition ($169 MSRP)" },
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
                    value: "1",
                    emptyText: "1"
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
                    name: "connection",
                    label: "Audio connection preference",
                    type: "select",
                    required: true,
                    options: [
                        "Wired 3.5 mm / USB-C (zero latency)",
                        "Bluetooth 5 wireless",
                        "Both wired & wireless",
                        "Not sure yet — need advice"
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
        }
    };

    function mountServiceForm(cfg) {
        const container = document.getElementById(cfg.mountId);
        if (!container) return;

        const hasFile = cfg.fields.some(function (f) { return f.type === "file"; });
        const enctype = hasFile ? ' enctype="multipart/form-data"' : "";
        const actionUrl = hasFile ? FILE_UPLOAD_ENDPOINT : WEB3FORMS_ENDPOINT;

        container.innerHTML =
            '<form class="quote-form" method="post" action="' + actionUrl + '"' + enctype + ">" +
                '<input type="hidden" name="access_key" value="' + WEB3FORMS_ACCESS_KEY + '">' +
                '<input type="hidden" name="from_name" value="Maximize Your Tech Website">' +
                '<input type="hidden" name="subject" value="' + escapeAttr(cfg.defaultSubject) + '">' +
                '<input type="hidden" name="redirect" value="' + THANK_YOU_URL + '">' +
                '<input type="checkbox" name="botcheck" class="hp-field" tabindex="-1" aria-hidden="true">' +
                '<div class="form-grid">' +
                    field("Name", "name", "text", true, false) +
                    field("Email", "email", "email", true, false) +
                    '<div><label for="' + cfg.formKey + '-phone">Phone / text (optional)</label>' +
                        '<input id="' + cfg.formKey + '-phone" name="phone" type="tel" autocomplete="tel" placeholder="For text / SMS updates"></div>' +
                    renderFieldsHtml(cfg.fields, cfg.formKey) +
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

        wireFileInputs(form, statusEl);

        if (primarySelect) {
            const qp = cfg.queryParam ? new URLSearchParams(location.search).get(cfg.queryParam) : null;
            if (qp) {
                const match = Array.prototype.some.call(primarySelect.options, function (o) { return o.value === qp; });
                if (match) primarySelect.value = qp;
            }
            syncDependentFields(form, cfg);
            primarySelect.addEventListener("change", function () {
                syncDependentFields(form, cfg);
            });

            const presetSelector = cfg.formKey === "goods"
                ? '[data-goods-service], [data-preset-form="goods"]'
                : '[data-preset-form="' + cfg.formKey + '"]';
            document.querySelectorAll(presetSelector).forEach(function (trigger) {
                trigger.addEventListener("click", function () {
                    const val = trigger.getAttribute("data-preset-value") || trigger.getAttribute("data-goods-service");
                    if (!val) return;
                    const match = Array.prototype.some.call(primarySelect.options, function (o) { return o.value === val; });
                    if (match) {
                        primarySelect.value = val;
                        syncDependentFields(form, cfg);
                    }
                });
            });
        }

        form.addEventListener("submit", function (event) {
            event.preventDefault();
            submitWeb3Form({
                form: form,
                submitBtn: submitBtn,
                statusEl: statusEl,
                subjectInput: subjectInput,
                botcheckInput: botcheckInput,
                fields: cfg.fields,
                eventName: cfg.eventName,
                eventParams: function () {
                    return { primary: primarySelect ? primarySelect.value : "" };
                },
                buildSubject: cfg.buildSubject,
                buildSummary: cfg.buildSummary
            });
        });
    }

    // Mount dedicated service forms when present on service pages
    Object.keys(SERVICE_SPECS).forEach(function (key) {
        mountServiceForm(SERVICE_SPECS[key]);
    });

    // General quote form (index.html and contact.html) — dynamically loads matching service options
    const mount = document.getElementById("quote-mount");
    if (mount) {
        const GENERAL_FIELDS = [
            { name: "date_needed", label: "Date needed (optional)", type: "date" },
            { name: "place", label: "Place (optional)", type: "text", placeholder: "Philomath, Corvallis, Albany, etc." },
            { name: "details", payloadKey: "message", label: "What you need", type: "textarea", required: true, full: true }
        ];

        const OFFER_TO_SERVICE = {
            delivery: { spec: "delivery", preset: "standard" },
            captions: { spec: "access", preset: "captions" },
            stream: { spec: "access", preset: "stream" },
            video: { spec: "access", preset: "video" },
            goods: { spec: "goods", preset: "vinyl" },
            computer: { spec: "computer", preset: "mid" },
            woojer: { spec: "woojer", preset: "mixed" },
            "woojer-vest": { spec: "woojer", preset: "vest4" },
            "woojer-strap": { spec: "woojer", preset: "strap4" },
            "woojer-mat": { spec: "woojer", preset: "mat" }
        };

        mount.innerHTML =
            '<form class="quote-form" method="post" action="' + WEB3FORMS_ENDPOINT + '" enctype="multipart/form-data">' +
                '<input type="hidden" name="access_key" value="' + WEB3FORMS_ACCESS_KEY + '">' +
                '<input type="hidden" name="from_name" value="Maximize Your Tech Website">' +
                '<input type="hidden" name="subject" value="Quote request — Maximize Your Tech">' +
                '<input type="hidden" name="redirect" value="' + THANK_YOU_URL + '">' +
                '<input type="checkbox" name="botcheck" class="hp-field" tabindex="-1" aria-hidden="true">' +
                '<div class="form-grid">' +
                    field("Name", "name", "text", true, false) +
                    field("Email", "email", "email", true, false) +
                    '<div><label for="quote-phone">Phone / text (optional)</label>' +
                        '<input id="quote-phone" name="phone" type="tel" autocomplete="tel" placeholder="For text / SMS updates"></div>' +
                    '<div><label for="offer">Offer</label><select id="offer" name="offer" required>' +
                        '<option value="">Choose one</option>' +
                        '<option value="delivery">Tech delivery &amp; onsite setup</option>' +
                        '<option value="captions">Live room captions</option>' +
                        '<option value="stream">Live stream</option>' +
                        '<option value="video">Caption a finished video</option>' +
                        '<option value="goods">Made goods (vinyl, 3D print, engraving)</option>' +
                        '<option value="computer">Computer build or upgrade</option>' +
                        '<option value="woojer">Woojer haptics (general or bulk order)</option>' +
                        '<option value="woojer-vest">Woojer Vest 4 / Made for Meta</option>' +
                        '<option value="woojer-strap">Woojer Strap 4</option>' +
                        '<option value="woojer-mat">Woojer Mat / Mat Plus / Mat Pro</option>' +
                        '<option value="other">Something else</option>' +
                    "</select></div>" +
                    '<div id="quote-dynamic-fields" class="full form-grid"></div>' +
                    '<div class="full form-actions">' +
                        '<button class="button" type="submit">Send request</button>' +
                        '<p class="form-status" role="status" aria-live="polite" hidden></p>' +
                    "</div>" +
                "</div>" +
            "</form>";

        const form = mount.querySelector("form");
        const offerSelect = form.querySelector("[name=offer]");
        const dynamicSlot = form.querySelector("#quote-dynamic-fields");
        const submitBtn = form.querySelector('button[type="submit"]');
        const statusEl = form.querySelector(".form-status");
        const subjectInput = form.querySelector('input[name="subject"]');
        const botcheckInput = form.querySelector('input[name="botcheck"]');

        let activeSpec = null;
        let activeFields = GENERAL_FIELDS;

        function renderDynamicOfferFields() {
            const mapping = OFFER_TO_SERVICE[offerSelect.value];
            activeSpec = mapping ? SERVICE_SPECS[mapping.spec] : null;
            activeFields = activeSpec ? activeSpec.fields : GENERAL_FIELDS;

            dynamicSlot.innerHTML = renderFieldsHtml(activeFields, "q-" + (activeSpec ? activeSpec.formKey : "gen"));
            wireFileInputs(dynamicSlot, statusEl);

            if (activeSpec && activeSpec.primaryField) {
                const ps = dynamicSlot.querySelector('[name="' + activeSpec.primaryField + '"]');
                if (ps && mapping.preset) {
                    const match = Array.prototype.some.call(ps.options, function (o) { return o.value === mapping.preset; });
                    if (match) ps.value = mapping.preset;
                }
                syncDependentFields(dynamicSlot, activeSpec);
                if (ps) {
                    ps.addEventListener("change", function () {
                        syncDependentFields(dynamicSlot, activeSpec);
                    });
                }
            }
        }

        const requested = new URLSearchParams(location.search).get("offer");
        if (requested && (OFFER_TO_SERVICE[requested] || requested === "other")) {
            offerSelect.value = requested;
        }
        renderDynamicOfferFields();
        offerSelect.addEventListener("change", renderDynamicOfferFields);

        form.addEventListener("submit", function (event) {
            event.preventDefault();
            const offerValue = offerSelect.value || "other";
            const offerLabel = offerSelect.options[offerSelect.selectedIndex]
                ? offerSelect.options[offerSelect.selectedIndex].text
                : offerValue;

            submitWeb3Form({
                form: form,
                submitBtn: submitBtn,
                statusEl: statusEl,
                subjectInput: subjectInput,
                botcheckInput: botcheckInput,
                fields: activeFields,
                extraPayload: { offer: offerLabel },
                eventName: "quote_request_submit",
                eventParams: function () {
                    return { offer: offerValue };
                },
                buildSubject: function (vals, labels) {
                    return activeSpec ? activeSpec.buildSubject(vals, labels) : ("Quote — " + offerLabel);
                },
                buildSummary: function (vals, labels) {
                    return activeSpec ? activeSpec.buildSummary(vals, labels) : offerLabel;
                }
            });
        });
    }
})();
