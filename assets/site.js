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
        footer.innerHTML =
            '<div class="site-footer-inner">' +
                "<div>" +
                    "<h2>Shop</h2>" +
                    "<p>Maximize Your Tech, LLC<br>560 Mc Call Way<br>Philomath, OR 97370</p>" +
                    '<p><a href="mailto:mayan.fogarty@maximizeyourtech.com">mayan.fogarty@maximizeyourtech.com</a></p>' +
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
                '<p class="fine">Privacy &amp; affiliate disclosure: This site uses Google Tag to measure traffic and earns commissions on qualifying Woojer affiliate purchases at no extra cost to you. Quote forms open your email client and do not store data on this site.</p>' +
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

    const mount = document.getElementById("quote-mount");
    if (!mount) return;

    mount.innerHTML =
        '<form class="quote-form" method="post" action="mailto:mayan.fogarty@maximizeyourtech.com" enctype="text/plain">' +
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
                '<div class="full"><button class="button" type="submit">Open the email</button></div>' +
            "</div>" +
        "</form>";

    const form = mount.querySelector("form");
    const select = form.querySelector("[name=offer]");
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

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        const data = new FormData(form);
        const offerLabel = select.options[select.selectedIndex].text;
        trackEvent("quote_request_open", {
            offer: String(data.get("offer") || ""),
            source_page: page
        });
        const body = [
            "Name: " + data.get("name"),
            "Email: " + data.get("email"),
            "Offer: " + offerLabel,
            "Date needed: " + (data.get("date") || "not set"),
            "Place: " + (data.get("place") || "not set"),
            "",
            String(data.get("details") || "")
        ].join("\n");
        location.href = "mailto:mayan.fogarty@maximizeyourtech.com?subject=" +
            encodeURIComponent("Quote — " + offerLabel) +
            "&body=" + encodeURIComponent(body);
    });
})();
