/* Epilonge Clinic — shared behaviour.
   Every clinic fact (phone, fees, schedule) lives in CLINIC below: change it here, it updates everywhere.
   Source: client intake form (Dec 2026). Google Business Profile lists a different phone and hours; intake form wins. */
(function () {
    var ALL_WEEK = [0, 1, 2, 3, 4, 5, 6];
    var CLINIC = {
        name: 'Epilonge Clinic',
        phone: '+918849604494',
        phoneDisplay: '+91 88496 04494',
        whatsapp: '918849604494',
        email: 'dhwaneel.25@gmail.com',
        address: 'Shop No. 8, Shrungal Palace, opp. DMart, Nem Nagar, Pandesara, Udhana, Surat, Gujarat 394210',
        addressShort: 'Pandesara, Udhana, Surat',
        maps: 'https://maps.app.goo.gl/DTPtNBmrtZwuWeXk8',
        mapsEmbed: 'https://maps.google.com/maps?q=Epilonge%20clinic%2C%20Shrungal%20Palace%2C%20Pandesara%2C%20Surat&z=16&output=embed',
        gbp: 'https://maps.app.goo.gl/DTPtNBmrtZwuWeXk8',
        instagram: 'https://instagram.com/epilonge.clinic',
        igHandle: '@epilonge.clinic',
        site: 'https://opd.medcortico.com/epilongeclinic/',
        slotMinutes: 15,
        gaId: '', /* GA4 measurement ID, e.g. 'G-XXXXXXX'. Empty = no analytics loaded. */
        doctors: [{
            id: 'dhwaneel',
            name: 'Dr Dhwaneel Jariwala',
            title: 'General Physician',
            initials: 'DJ',
            modes: {
                clinic: {
                    name: 'In-clinic consultation',
                    where: 'Epilonge Clinic, Pandesara, Surat',
                    fee: 200,
                    payNote: 'Pay at the clinic',
                    sessions: [
                        { days: ALL_WEEK, start: '09:00', end: '14:00' },
                        { days: ALL_WEEK, start: '17:00', end: '21:00' }
                    ]
                },
                online: {
                    name: 'Online video consultation',
                    where: 'Video call (link shared on WhatsApp)',
                    fee: 200,
                    payNote: 'Pay before the video call (details on WhatsApp)',
                    sessions: [
                        { days: ALL_WEEK, start: '09:00', end: '14:00' },
                        { days: ALL_WEEK, start: '17:00', end: '21:00' }
                    ]
                }
            }
        }]
    };
    window.CLINIC = CLINIC;
    var DOC = CLINIC.doctors[0];

    /* ---------- Icons (Lucide-style, inline so pages work from disk) ---------- */
    var ICONS = {
        phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
        wa: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/><path d="M9 10.5c.5 1.5 2 3 3.5 3.5l1-1 2 1c-.3 1-1.2 1.6-2.2 1.5C10.6 15.2 8.8 13.4 8.5 10.7 8.4 9.7 9 8.8 10 8.5l1 2Z"/>',
        calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
        'calendar-check': '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M9 16l2 2 4-4"/>',
        video: '<path d="m22 8-6 4 6 4V8Z"/><rect x="2" y="6" width="14" height="12" rx="2"/>',
        clinic: '<path d="M3 21h18M5 21V8l7-5 7 5v13M10 10h4M12 8v4M9 21v-4h6v4"/>',
        check: '<path d="M20 6 9 17l-5-5"/>',
        'arrow-right': '<path d="M5 12h14M12 5l7 7-7 7"/>',
        'arrow-left': '<path d="M19 12H5M12 19l-7-7 7-7"/>',
        menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
        x: '<path d="M18 6 6 18M6 6l12 12"/>',
        pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
        mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
        instagram: '<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
        clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
        activity: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
        scale: '<path d="M12 3v18M5 7h14M5 7l-3 7a4 4 0 0 0 6 0L5 7ZM19 7l-3 7a4 4 0 0 0 6 0l-3-7ZM8 21h8"/>',
        report: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>',
        flask: '<path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3M7 15h10"/>',
        drop: '<path d="M12 2.7s-6 6.3-6 11.3a6 6 0 0 0 12 0c0-5-6-11.3-6-11.3Z"/>',
        shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
        info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
        alert: '<path d="m21.7 18-8-14a2 2 0 0 0-3.4 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3Z"/><path d="M12 9v4M12 17h.01"/>',
        steth: '<path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 12 0V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/><path d="M8 15v1a6 6 0 0 0 12 0v-4"/><circle cx="20" cy="10" r="2"/>',
        leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10Z"/><path d="M2 21c0-3 1.9-5.4 5.1-6"/>',
        book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5v15ZM4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
        user: '<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>',
        heart: '<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/>',
        clipboard: '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M9 14l2 2 4-4"/>',
        syringe: '<path d="m18 2 4 4M17 7l3-3M19 9 8.7 19.3a1 1 0 0 1-1.4 0l-2.6-2.6a1 1 0 0 1 0-1.4L15 5M9 11l4 4M5 19l-3 3M14 4l6 6"/>',
        star: '<path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1Z"/>',
        search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
        download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
        target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
        external: '<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
        trend: '<path d="m22 17-8.5-8.5-5 5L2 7M16 17h6v-6"/>',
        zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z"/>',
        print: '<path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
        refresh: '<path d="M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16M3 21v-5h5"/>',
        eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
        bone: '<path d="M17 10c.7-.7 1.7-.9 2.6-.6a2.5 2.5 0 0 0 .4-4.8 2.5 2.5 0 0 0-4.8.4c.3.9.1 1.9-.6 2.6l-4.2 4.2c-.7.7-1.7.9-2.6.6a2.5 2.5 0 0 0-.4 4.8 2.5 2.5 0 0 0 4.8-.4c-.3-.9-.1-1.9.6-2.6Z"/>'
    };
    function icon(name) { return '<i data-i="' + name + '" aria-hidden="true"><svg viewBox="0 0 24 24">' + (ICONS[name] || '') + '</svg></i>'; }
    function fillIcons(root) {
        (root || document).querySelectorAll('i[data-i]').forEach(function (el) {
            if (el.firstChild) return;
            el.setAttribute('aria-hidden', 'true');
            el.innerHTML = '<svg viewBox="0 0 24 24">' + (ICONS[el.getAttribute('data-i')] || '') + '</svg>';
        });
    }

    /* ---------- Time helpers ---------- */
    var DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    var DAY_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    function toMin(t) { var p = t.split(':'); return +p[0] * 60 + +p[1]; }
    function fmtTime(min) {
        var h = Math.floor(min / 60), m = min % 60, ap = h >= 12 ? 'PM' : 'AM';
        return (h % 12 || 12) + (m ? ':' + String(m).padStart(2, '0') : '') + ' ' + ap;
    }
    function dayList(days) {
        var s = days.join(',');
        if (s === '0,1,2,3,4,5,6') return 'Every day';
        if (s === '1,2,3,4,5,6') return 'Mon – Sat';
        if (s === '1,2,3,4,5') return 'Mon – Fri';
        return days.map(function (d) { return DAY_SHORT[d]; }).join(', ');
    }
    function modeOf(mode, doc) { return (doc || DOC).modes[mode]; }
    function sessionsOn(mode, date, doc) {
        return modeOf(mode, doc).sessions.filter(function (s) { return s.days.indexOf(date.getDay()) > -1; });
    }
    function status(mode, now) {
        now = now || new Date();
        var mins = now.getHours() * 60 + now.getMinutes();
        var today = sessionsOn(mode, now);
        for (var i = 0; i < today.length; i++) {
            var a = toMin(today[i].start), b = toMin(today[i].end);
            if (mins >= a && mins < b) return { open: true, text: 'Consulting now · until ' + fmtTime(b) };
        }
        for (var d = 0; d < 8; d++) {
            var day = new Date(now); day.setDate(now.getDate() + d);
            var list = sessionsOn(mode, day).slice().sort(function (x, y) { return toMin(x.start) - toMin(y.start); });
            for (var j = 0; j < list.length; j++) {
                if (d === 0 && toMin(list[j].start) <= mins) continue;
                var label = d === 0 ? 'today' : d === 1 ? 'tomorrow' : DAY[day.getDay()];
                return { open: false, text: 'Next: ' + label + ' at ' + fmtTime(toMin(list[j].start)) };
            }
        }
        return { open: false, text: '' };
    }
    function sessionText(mode) {
        var m = modeOf(mode);
        return dayList(m.sessions[0].days) + ' · ' + m.sessions.map(function (s) { return fmtTime(toMin(s.start)) + '–' + fmtTime(toMin(s.end)); }).join(', ');
    }
    function waLink(text) { return 'https://wa.me/' + CLINIC.whatsapp + (text ? '?text=' + encodeURIComponent(text) : ''); }
    function rupees(n) { return '₹' + n.toLocaleString('en-IN'); }

    /* ---------- Analytics (GA4 only when CLINIC.gaId is set) ---------- */
    function loadGA() {
        if (!CLINIC.gaId) return;
        var s = document.createElement('script');
        s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + CLINIC.gaId;
        document.head.appendChild(s);
        window.dataLayer = window.dataLayer || [];
        window.gtag = function () { window.dataLayer.push(arguments); };
        window.gtag('js', new Date()); window.gtag('config', CLINIC.gaId);
    }
    function track(name, params) { if (window.gtag) window.gtag('event', name, params || {}); }

    window.SiteUtil = {
        toMin: toMin, fmtTime: fmtTime, dayList: dayList, sessionsOn: sessionsOn, status: status, sessionText: sessionText,
        waLink: waLink, rupees: rupees, icon: icon, fillIcons: fillIcons, track: track, modeOf: modeOf, DAY: DAY, DAY_SHORT: DAY_SHORT
    };

    /* ---------- Layout ---------- */
    var LINKS = [
        ['index.html', 'Home'],
        ['about.html', 'About'],
        ['tools.html', 'Health Tools'],
        ['resources.html', 'Resources'],
        ['index.html#timings', 'Timings & Fees'],
        ['index.html#contact', 'Contact']
    ];
    var TOOL_PAGES = ['tools.html', 'b12-check.html', 'diabetes-risk.html', 'checkup-planner.html'];
    var RES_PAGES = ['resources.html', 'blog-prediabetes.html', 'blog-weight-loss.html'];
    var page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();

    function logoHTML(cls) {
        return '<a href="index.html" class="' + cls + '" aria-label="Epilonge Clinic home"><span class="mark">' + icon('leaf') + '</span>' +
            '<span class="word">Epilonge<small>Clinic · Surat</small></span></a>';
    }

    function buildNav() {
        var nav = document.getElementById('navbar');
        if (!nav) return;
        var cur = function (href) {
            if (href.indexOf('#') > -1) return false;
            if (href === 'tools.html' && TOOL_PAGES.indexOf(page) > -1) return true;
            if (href === 'resources.html' && RES_PAGES.indexOf(page) > -1) return true;
            return href === page;
        };
        nav.innerHTML = logoHTML('logo') +
            '<ul class="nav-links">' + LINKS.slice(0, 5).map(function (l) {
                return '<li><a href="' + l[0] + '"' + (cur(l[0]) ? ' class="current" aria-current="page"' : '') + '>' + l[1] + '</a></li>';
            }).join('') + '</ul>' +
            '<div class="nav-actions">' +
            '<a href="tel:' + CLINIC.phone + '" class="nav-phone" data-track="call_click">' + icon('phone') + '<span>' + CLINIC.phoneDisplay + '</span></a>' +
            (page === 'book.html' ? '' : '<a href="book.html" class="btn btn-primary btn-sm" data-track="book_click">Book Appointment</a>') +
            '<button class="menu-btn" type="button" aria-label="Open menu" aria-controls="mobileMenu" aria-expanded="false">' + icon('menu') + '</button>' +
            '</div>' +
            '<div class="mobile-menu" id="mobileMenu">' +
            '<a href="tel:' + CLINIC.phone + '" data-track="call_click">' + icon('phone') + ' Call ' + CLINIC.phoneDisplay + '</a>' +
            LINKS.map(function (l) { return '<a href="' + l[0] + '">' + l[1] + '</a>'; }).join('') +
            '<a href="book.html" data-track="book_click">Book an Appointment →</a></div>';

        var btn = nav.querySelector('.menu-btn'), menu = nav.querySelector('.mobile-menu');
        var setOpen = function (open) {
            menu.classList.toggle('open', open);
            btn.setAttribute('aria-expanded', String(open));
            btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
            btn.innerHTML = icon(open ? 'x' : 'menu');
        };
        btn.addEventListener('click', function (e) { e.stopPropagation(); setOpen(!menu.classList.contains('open')); });
        menu.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
        document.addEventListener('click', function (e) { if (!nav.contains(e.target)) setOpen(false); });
        document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
        var onScroll = function () { nav.classList.toggle('scrolled', window.scrollY > 40); };
        window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
    }

    function buildFooter() {
        var f = document.querySelector('footer[data-auto]');
        if (!f) return;
        f.innerHTML = '<div class="wrap"><div class="footer-grid">' +
            '<div>' + logoHTML('footer-logo word-logo logo') +
            '<p>' + DOC.name + ', general physician. Primary care, prevention and metabolic health, with evidence-based advice and no hype.</p>' +
            '<div class="socials"><a href="' + CLINIC.instagram + '" target="_blank" rel="noopener" aria-label="Instagram">' + icon('instagram') + '</a>' +
            '<a href="' + waLink('Hello Doctor, I would like to book a consultation.') + '" target="_blank" rel="noopener" aria-label="WhatsApp" data-track="whatsapp_click">' + icon('wa') + '</a>' +
            '<a href="mailto:' + CLINIC.email + '" aria-label="Email">' + icon('mail') + '</a></div></div>' +
            '<div><h4>Care</h4><ul>' +
            '<li><a href="index.html#care">Metabolic health</a></li><li><a href="index.html#care">Weight management</a></li>' +
            '<li><a href="index.html#care">Health check-ups</a></li><li><a href="index.html#care">Report interpretation</a></li>' +
            '<li><a href="index.html#care">Everyday illness &amp; primary care</a></li></ul></div>' +
            '<div><h4>Health Tools</h4><ul>' +
            '<li><a href="b12-check.html">Do I need B12 injections?</a></li><li><a href="diabetes-risk.html">Diabetes Risk Score</a></li>' +
            '<li><a href="checkup-planner.html">Check-up Planner</a></li><li><a href="resources.html">Articles &amp; guides</a></li>' +
            '<li><a href="book.html">Book Appointment</a></li></ul></div>' +
            '<div><h4>Clinic &amp; Contact</h4><ul class="f-contact">' +
            '<li>' + icon('clinic') + '<span>Clinic: ' + sessionText('clinic') + '</span></li>' +
            '<li>' + icon('video') + '<span>Online: ' + sessionText('online') + '</span></li>' +
            '<li>' + icon('phone') + '<a href="tel:' + CLINIC.phone + '" data-track="call_click">' + CLINIC.phoneDisplay + '</a></li>' +
            '<li>' + icon('mail') + '<a href="mailto:' + CLINIC.email + '">' + CLINIC.email + '</a></li>' +
            '<li>' + icon('pin') + '<a href="' + CLINIC.maps + '" target="_blank" rel="noopener">' + CLINIC.address + '</a></li></ul></div>' +
            '</div><div class="footer-bottom"><span>&copy; ' + new Date().getFullYear() + ' Epilonge Clinic. Information on this site is educational and not a substitute for a consultation.' +
            (CLINIC.gaId ? ' <span class="privacy-note">This site uses Google Analytics to count visits.</span>' : '') + '</span>' +
            '<span>Built by <a href="https://medcortico.com" target="_blank" rel="noopener">MedCortico</a></span></div></div>';
    }

    function buildBars() {
        var msg = 'Hello Doctor, I would like to book a consultation.';
        if (!document.querySelector('.wa-float')) {
            var w = document.createElement('a');
            w.className = 'wa-float'; w.href = waLink(msg); w.target = '_blank'; w.rel = 'noopener';
            w.setAttribute('aria-label', 'Chat on WhatsApp'); w.setAttribute('data-track', 'whatsapp_click');
            w.innerHTML = icon('wa');
            document.body.appendChild(w);
        }
        var bar = document.createElement('div');
        bar.className = 'mobile-bar'; bar.setAttribute('aria-label', 'Quick actions');
        bar.innerHTML = '<a href="tel:' + CLINIC.phone + '" data-track="call_click">' + icon('phone') + ' Call</a>' +
            '<a class="wa" href="' + waLink(msg) + '" target="_blank" rel="noopener" data-track="whatsapp_click">' + icon('wa') + ' WhatsApp</a>' +
            (page === 'book.html' ? '<a href="' + CLINIC.maps + '" target="_blank" rel="noopener">' + icon('pin') + ' Map</a>'
                : '<a class="book" href="book.html" data-track="book_click">' + icon('calendar-check') + ' Book</a>');
        document.body.appendChild(bar);
    }

    /* Fill data-* hooks from CLINIC so facts are never hard-coded in pages */
    function fillData() {
        document.querySelectorAll('[data-status]').forEach(function (el) {
            var s = status(el.getAttribute('data-status'));
            el.classList.toggle('off', !s.open);
            el.innerHTML = '<span class="live-dot"></span> ' + s.text;
        });
        document.querySelectorAll('[data-sched]').forEach(function (el) {
            var m = modeOf(el.getAttribute('data-sched'));
            el.innerHTML = m.sessions.map(function (s) {
                var label = toMin(s.start) < 12 * 60 ? 'Morning' : 'Evening';
                return '<tr><td>' + dayList(s.days) + '<br><small>' + label + '</small></td><td>' + fmtTime(toMin(s.start)) + ' – ' + fmtTime(toMin(s.end)) + '</td></tr>';
            }).join('');
        });
        document.querySelectorAll('[data-sessions]').forEach(function (el) { el.textContent = sessionText(el.getAttribute('data-sessions')); });
        document.querySelectorAll('[data-fee]').forEach(function (el) { el.textContent = rupees(modeOf(el.getAttribute('data-fee')).fee); });
        document.querySelectorAll('[data-fact]').forEach(function (el) {
            var k = el.getAttribute('data-fact'), v = CLINIC[k];
            if (v === undefined) return;
            if (el.tagName === 'A') {
                if (k === 'phoneDisplay') el.href = 'tel:' + CLINIC.phone;
                if (k === 'email') el.href = 'mailto:' + v;
                if (k === 'address') { el.href = CLINIC.maps; el.target = '_blank'; el.rel = 'noopener'; }
            }
            el.textContent = v;
        });
        document.querySelectorAll('[data-href]').forEach(function (el) {
            var k = el.getAttribute('data-href');
            el.href = k === 'tel' ? 'tel:' + CLINIC.phone : CLINIC[k];
            if (/^http/.test(el.href)) { el.target = '_blank'; el.rel = 'noopener'; }
        });
        document.querySelectorAll('[data-wa]').forEach(function (el) {
            el.href = waLink(el.getAttribute('data-wa')); el.target = '_blank'; el.rel = 'noopener';
            if (!el.hasAttribute('data-track')) el.setAttribute('data-track', 'whatsapp_click');
        });
        document.querySelectorAll('iframe[data-map]').forEach(function (el) { el.src = CLINIC.mapsEmbed; });
    }

    function bindTracking() {
        document.addEventListener('click', function (e) {
            var a = e.target.closest('[data-track]');
            if (a) track(a.getAttribute('data-track'), { page: page });
        });
    }

    function reveal() {
        var els = document.querySelectorAll('.reveal');
        if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('active'); }); return; }
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('active'); io.unobserve(en.target); } });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
        els.forEach(function (e) { io.observe(e); });
    }

    function ready(fn) { if (document.readyState !== 'loading') fn(); else document.addEventListener('DOMContentLoaded', fn); }
    ready(function () { loadGA(); buildNav(); buildFooter(); buildBars(); fillData(); fillIcons(); bindTracking(); reveal(); });
})();
