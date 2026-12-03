/* Dr. Shresth Manglik — shared behaviour.
   Every clinic fact (phone, fees, schedule) lives in CLINIC below: change it here, it updates everywhere. */
(function () {
    var CLINIC = {
        doctor: 'Dr. Shresth Manglik',
        phone: '+918237391620',
        phoneDisplay: '+91 82373 91620',
        whatsapp: '918237391620',
        email: 'drshresthmanglik@gmail.com',
        hospital: 'Sir Ganga Ram Hospital',
        address: 'Sir Ganga Ram Hospital, Old Rajendra Nagar, New Delhi 110060',
        maps: 'https://www.google.com/maps/search/?api=1&query=Sir+Ganga+Ram+Hospital+Old+Rajendra+Nagar+New+Delhi',
        instagram: 'https://instagram.com/drshresthmanglik',
        igHandle: '@drshresthmanglik',
        slotMinutes: 15,
        modes: {
            clinic: {
                name: 'In-person OPD',
                where: 'Sir Ganga Ram Hospital, New Delhi',
                fee: 1500,
                sessions: [
                    { days: [1, 3, 5], start: '08:00', end: '10:00', room: 'Room F51' },
                    { days: [2, 4, 6], start: '18:00', end: '20:00', room: 'Room F21' }
                ]
            },
            online: {
                name: 'Online video consultation',
                where: 'Video call (link shared on WhatsApp)',
                fee: 500,
                sessions: [
                    { days: [1, 2, 3, 4, 5], start: '11:00', end: '13:00' },
                    { days: [1, 2, 3, 4, 5], start: '18:00', end: '20:00' }
                ]
            }
        }
    };
    window.CLINIC = CLINIC;

    var DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    var DAY_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    function toMin(t) { var p = t.split(':'); return +p[0] * 60 + +p[1]; }
    function fmtTime(min) {
        var h = Math.floor(min / 60), m = min % 60, ap = h >= 12 ? 'PM' : 'AM';
        var h12 = h % 12 || 12;
        return h12 + (m ? ':' + String(m).padStart(2, '0') : '') + ' ' + ap;
    }
    function dayList(days) {
        var s = days.join(',');
        if (s === '1,2,3,4,5') return 'Mon – Fri';
        if (s === '1,3,5') return 'Mon, Wed, Fri';
        if (s === '2,4,6') return 'Tue, Thu, Sat';
        return days.map(function (d) { return DAY_SHORT[d]; }).join(', ');
    }
    function sessionsOn(mode, date) {
        return CLINIC.modes[mode].sessions.filter(function (s) { return s.days.indexOf(date.getDay()) > -1; });
    }
    /* Status for "open now" lines: returns {open, text} */
    function status(mode, now) {
        now = now || new Date();
        var mins = now.getHours() * 60 + now.getMinutes();
        var today = sessionsOn(mode, now);
        for (var i = 0; i < today.length; i++) {
            var a = toMin(today[i].start), b = toMin(today[i].end);
            if (mins >= a && mins < b) return { open: true, text: 'Consulting now · until ' + fmtTime(b) + (today[i].room ? ' · ' + today[i].room : '') };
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
    function waLink(text) { return 'https://wa.me/' + CLINIC.whatsapp + (text ? '?text=' + encodeURIComponent(text) : ''); }
    function rupees(n) { return '₹' + n.toLocaleString('en-IN'); }

    window.SiteUtil = { toMin: toMin, fmtTime: fmtTime, dayList: dayList, sessionsOn: sessionsOn, status: status, waLink: waLink, rupees: rupees, DAY: DAY, DAY_SHORT: DAY_SHORT };

    var LINKS = [
        ['index.html', 'Home'],
        ['about.html', 'About'],
        ['treatments.html', 'Treatments'],
        ['tools.html', 'Patient Tools'],
        ['index.html#timings', 'Timings & Fees'],
        ['index.html#contact', 'Contact']
    ];
    var TOOL_PAGES = ['tools.html', 'hernia-check.html', 'piles-fissure-fistula.html', 'bmi-bariatric.html', 'recovery-planner.html'];
    var page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();

    function buildNav() {
        var nav = document.getElementById('navbar');
        if (!nav) return;
        var cur = function (href) {
            var p = href.split('#')[0];
            if (href.indexOf('#') > -1) return false;
            if (p === 'tools.html' && TOOL_PAGES.indexOf(page) > -1) return true;
            return p === page;
        };
        nav.innerHTML =
            '<a href="index.html" class="logo" aria-label="Dr. Shresth Manglik home"><img src="photos/logo.png" alt="Dr. Shresth Manglik, Robotic, Laparoscopic, Laser, Bariatric & General Surgeon" width="768" height="136"></a>' +
            '<ul class="nav-links">' + LINKS.slice(0, 5).map(function (l) {
                return '<li><a href="' + l[0] + '"' + (cur(l[0]) ? ' class="current" aria-current="page"' : '') + '>' + l[1] + '</a></li>';
            }).join('') + '</ul>' +
            '<div class="nav-actions">' +
            '<a href="tel:' + CLINIC.phone + '" class="nav-phone"><i class="fas fa-phone-alt"></i><span>' + CLINIC.phoneDisplay + '</span></a>' +
            (page === 'book.html' ? '' : '<a href="book.html" class="btn btn-primary btn-sm">Book Appointment</a>') +
            '<button class="menu-btn" type="button" aria-label="Open menu" aria-controls="mobileMenu" aria-expanded="false"><i class="fas fa-bars"></i></button>' +
            '</div>' +
            '<div class="mobile-menu" id="mobileMenu">' +
            '<a href="tel:' + CLINIC.phone + '"><i class="fas fa-phone-alt"></i> Call ' + CLINIC.phoneDisplay + '</a>' +
            LINKS.map(function (l) { return '<a href="' + l[0] + '">' + l[1] + '</a>'; }).join('') +
            '<a href="book.html">Book an Appointment →</a></div>';

        var btn = nav.querySelector('.menu-btn'), menu = nav.querySelector('.mobile-menu');
        var setOpen = function (open) {
            menu.classList.toggle('open', open);
            btn.setAttribute('aria-expanded', String(open));
            btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
            btn.innerHTML = open ? '<i class="fas fa-xmark"></i>' : '<i class="fas fa-bars"></i>';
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
        var c = CLINIC.modes.clinic, o = CLINIC.modes.online;
        var sched = c.sessions.map(function (s) { return '<li><i class="fas fa-hospital"></i><span>' + dayList(s.days) + ' · ' + fmtTime(toMin(s.start)) + ' – ' + fmtTime(toMin(s.end)) + (s.room ? ' · ' + s.room : '') + '</span></li>'; }).join('') +
            '<li><i class="fas fa-video"></i><span>Online: ' + dayList(o.sessions[0].days) + ' · ' + o.sessions.map(function (s) { return fmtTime(toMin(s.start)) + '–' + fmtTime(toMin(s.end)); }).join(', ') + '</span></li>';
        f.innerHTML = '<div class="wrap"><div class="footer-grid">' +
            '<div><a href="index.html" class="footer-logo"><img src="photos/logo.png" alt="Dr. Shresth Manglik" width="768" height="136"></a>' +
            '<p>Associate Consultant, Department of Laparoscopic, Laser &amp; General Surgery, Sir Ganga Ram Hospital, New Delhi.</p>' +
            '<div class="socials"><a href="' + CLINIC.instagram + '" target="_blank" rel="noopener" aria-label="Instagram"><i class="fab fa-instagram"></i></a>' +
            '<a href="' + waLink('Hello Doctor, I would like to book a consultation.') + '" target="_blank" rel="noopener" aria-label="WhatsApp"><i class="fab fa-whatsapp"></i></a>' +
            '<a href="mailto:' + CLINIC.email + '" aria-label="Email"><i class="fas fa-envelope"></i></a></div></div>' +
            '<div><h4>Treatments</h4><ul>' +
            '<li><a href="treatments.html#hernia">Hernia &amp; Abdominal Wall</a></li><li><a href="treatments.html#gallbladder">Gallbladder Stones</a></li>' +
            '<li><a href="treatments.html#proctology">Piles, Fissure &amp; Fistula</a></li><li><a href="treatments.html#appendix">Appendicitis</a></li>' +
            '<li><a href="treatments.html#laparoscopic">Laparoscopic Surgery</a></li><li><a href="treatments.html#pilonidal">Pilonidal Sinus</a></li></ul></div>' +
            '<div><h4>Patient Tools</h4><ul>' +
            '<li><a href="hernia-check.html">Hernia Symptom Check</a></li><li><a href="piles-fissure-fistula.html">Piles, Fissure or Fistula?</a></li>' +
            '<li><a href="bmi-bariatric.html">BMI &amp; Bariatric Eligibility</a></li><li><a href="recovery-planner.html">Surgery Recovery Planner</a></li>' +
            '<li><a href="book.html">Book Appointment</a></li></ul></div>' +
            '<div><h4>OPD &amp; Contact</h4><ul class="f-contact">' + sched +
            '<li><i class="fas fa-phone-alt"></i><a href="tel:' + CLINIC.phone + '">' + CLINIC.phoneDisplay + '</a></li>' +
            '<li><i class="fas fa-envelope"></i><a href="mailto:' + CLINIC.email + '">' + CLINIC.email + '</a></li>' +
            '<li><i class="fas fa-location-dot"></i><a href="' + CLINIC.maps + '" target="_blank" rel="noopener">' + CLINIC.address + '</a></li></ul></div>' +
            '</div><div class="footer-bottom"><span>&copy; ' + new Date().getFullYear() + ' Dr. Shresth Manglik. Information on this site is educational and not a substitute for a consultation.</span>' +
            '<span>Built by <a href="https://medcortico.com" target="_blank" rel="noopener">MedCortico</a></span></div></div>';
    }

    function buildBars() {
        var msg = 'Hello Doctor, I would like to book a consultation.';
        if (!document.querySelector('.wa-float')) {
            var w = document.createElement('a');
            w.className = 'wa-float'; w.href = waLink(msg); w.target = '_blank'; w.rel = 'noopener';
            w.setAttribute('aria-label', 'Chat on WhatsApp'); w.innerHTML = '<i class="fab fa-whatsapp"></i>';
            document.body.appendChild(w);
        }
        var bar = document.createElement('div');
        bar.className = 'mobile-bar'; bar.setAttribute('aria-label', 'Quick actions');
        bar.innerHTML = '<a href="tel:' + CLINIC.phone + '"><i class="fas fa-phone-alt"></i> Call</a>' +
            '<a class="wa" href="' + waLink(msg) + '" target="_blank" rel="noopener"><i class="fab fa-whatsapp"></i> WhatsApp</a>' +
            (page === 'book.html' ? '<a href="' + CLINIC.maps + '" target="_blank" rel="noopener"><i class="fas fa-location-dot"></i> Map</a>'
                : '<a class="book" href="book.html"><i class="fas fa-calendar-check"></i> Book</a>');
        document.body.appendChild(bar);
    }

    /* Fill any [data-status="clinic|online"] element with a live open/next line */
    function fillStatus() {
        document.querySelectorAll('[data-status]').forEach(function (el) {
            var s = status(el.getAttribute('data-status'));
            el.classList.toggle('off', !s.open);
            el.innerHTML = '<span class="live-dot"></span> ' + s.text;
        });
        document.querySelectorAll('[data-sched]').forEach(function (el) {
            var m = CLINIC.modes[el.getAttribute('data-sched')];
            el.innerHTML = m.sessions.map(function (s) {
                return '<tr><td>' + dayList(s.days) + '</td><td>' + fmtTime(toMin(s.start)) + ' – ' + fmtTime(toMin(s.end)) + (s.room ? '<br><small>' + s.room + '</small>' : '') + '</td></tr>';
            }).join('');
        });
        document.querySelectorAll('[data-fee]').forEach(function (el) { el.textContent = rupees(CLINIC.modes[el.getAttribute('data-fee')].fee); });
        document.querySelectorAll('[data-wa]').forEach(function (el) { el.href = waLink(el.getAttribute('data-wa')); el.target = '_blank'; el.rel = 'noopener'; });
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
    ready(function () { buildNav(); buildFooter(); buildBars(); fillStatus(); reveal(); });
})();
