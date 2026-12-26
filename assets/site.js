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
                '<p class="fine">Privacy &amp; affiliate disclosure: This site uses Google Tag to measure traffic and earns commissions on qualifying Woojer affiliate purchases at no extra cost to you. Quote forms send your request directly to the shop via FormSubmit and are not stored in a database on this site.</p>' +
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

    const mount = document.getElementById("quote-mount");
    if (!mount) return;

    const BUSINESS_EMAIL = "mayan.fogarty@maximizeyourtech.com";
    const FORMSUBMIT_ENDPOINT = "https://formsubmit.co/" + BUSINESS_EMAIL;
    const FORMSUBMIT_AJAX_ENDPOINT = "https://formsubmit.co/ajax/" + BUSINESS_EMAIL;
    const THANK_YOU_URL = "https://maximizeyourtech.com/request-submitted.html";

    mount.innerHTML =
        '<form class="quote-form" method="post" action="' + FORMSUBMIT_ENDPOINT + '">' +
            '<input type="hidden" name="_subject" value="Quote request — Maximize Your Tech">' +
            '<input type="hidden" name="_template" value="table">' +
            '<input type="hidden" name="_captcha" value="false">' +
            '<input type="hidden" name="_next" value="' + THANK_YOU_URL + '">' +
            '<input type="text" name="_honey" class="hp-field" tabindex="-1" autocomplete="off" aria-hidden="true">' +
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
    const subjectInput = form.querySelector('input[name="_subject"]');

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

    function showError(messageText) {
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

    form.addEventListener("submit", async function (event) {
        event.preventDefault();

        if (form.checkValidity && !form.checkValidity()) {
            form.reportValidity();
            return;
        }

        const data = new FormData(form);
        if (String(data.get("_honey") || "").trim() !== "") {
            location.assign(base + "request-submitted.html");
            return;
        }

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
            name: nameVal,
            email: emailVal,
            _replyto: emailVal,
            offer: offerLabel,
            date_needed: String(data.get("date") || "").trim() || "Not set",
            place: String(data.get("place") || "").trim() || "Not set",
            details: String(data.get("details") || "").trim(),
            source_page: page,
            _subject: subjectLine,
            _template: "table",
            _captcha: "false",
            _honey: ""
        };

        try {
            const response = await fetch(FORMSUBMIT_AJAX_ENDPOINT, {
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

            const ok = response.ok && result && (result.success === true || result.success === "true");
            if (ok) {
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

            if (result && typeof result.message === "string" && /activat/i.test(result.message)) {
                showError("This form needs one-time email activation first. Check the inbox for the FormSubmit confirmation link, or email");
            } else {
                showError("We couldn’t send your request right now. Please try again or email");
            }
        } catch (err) {
            showError("We couldn’t reach the mail service right now. Please check your connection and try again, or email");
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = originalLabel;
        }
    });
})();
