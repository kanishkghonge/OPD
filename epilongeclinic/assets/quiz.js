/* One-question-at-a-time engine shared by the health tools.
   Quiz.run({ mount, tool, questions, onDone(answers) })
   question: { id, q, help?, multi?, options: [{ v, label, sub?, none? }] }
   answers: { id: value } (multi -> array of values)
   Fires GA events tool_start (first answer) and tool_complete is left to the page (it knows the result band). */
(function () {
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    function ic(n) { return window.SiteUtil ? window.SiteUtil.icon(n) : ''; }

    function run(cfg) {
        var mount = cfg.mount, qs = cfg.questions, i = 0, ans = {}, started = false;
        mount.innerHTML =
            '<div class="q-progress" aria-hidden="true"><span></span></div>' +
            '<div class="q-count" aria-live="polite"></div><h2 class="q-title" tabindex="-1"></h2><p class="q-help"></p>' +
            '<div class="q-options" role="group"></div>' +
            '<div class="q-nav"><button type="button" class="btn btn-ghost q-back">' + ic('arrow-left') + ' Back</button>' +
            '<button type="button" class="btn btn-primary q-next">Next ' + ic('arrow-right') + '</button></div>';
        var bar = mount.querySelector('.q-progress span'), count = mount.querySelector('.q-count'),
            title = mount.querySelector('.q-title'), help = mount.querySelector('.q-help'),
            opts = mount.querySelector('.q-options'), back = mount.querySelector('.q-back'), next = mount.querySelector('.q-next');

        function render(focus) {
            var q = qs[i];
            bar.style.width = (i / qs.length * 100) + '%';
            count.textContent = 'Question ' + (i + 1) + ' of ' + qs.length + (q.multi ? ' · choose all that apply' : '');
            title.textContent = q.q;
            help.textContent = q.help || ''; help.style.display = q.help ? '' : 'none';
            opts.setAttribute('aria-label', q.q);
            opts.innerHTML = q.options.map(function (o, k) {
                var cur = ans[q.id], on = q.multi ? (cur || []).indexOf(o.v) > -1 : cur === o.v;
                return '<button type="button" class="choice' + (on ? ' on' : '') + '" data-k="' + k + '" aria-pressed="' + on + '"><span class="dot"' + (q.multi ? ' style="border-radius:6px"' : '') + '></span>' +
                    '<span>' + esc(o.label) + (o.sub ? '<br><small style="font-weight:500;color:var(--muted)">' + esc(o.sub) + '</small>' : '') + '</span></button>';
            }).join('');
            back.style.visibility = i === 0 ? 'hidden' : 'visible';
            next.innerHTML = i === qs.length - 1 ? 'See result ' + ic('check') : 'Next ' + ic('arrow-right');
            sync();
            if (focus) title.focus({ preventScroll: true });
        }
        function sync() {
            var q = qs[i], v = ans[q.id];
            next.disabled = q.multi ? !(v && v.length) : v === undefined;
        }
        function markStart() {
            if (started) return; started = true;
            if (window.SiteUtil) window.SiteUtil.track('tool_start', { tool: cfg.tool });
        }
        opts.addEventListener('click', function (e) {
            var b = e.target.closest('.choice'); if (!b) return;
            markStart();
            var q = qs[i], o = q.options[+b.getAttribute('data-k')];
            if (q.multi) {
                var arr = (ans[q.id] || []).slice();
                if (o.none) arr = [o.v];
                else {
                    arr = arr.filter(function (x) { return !q.options.some(function (p) { return p.none && p.v === x; }); });
                    var at = arr.indexOf(o.v); if (at > -1) arr.splice(at, 1); else arr.push(o.v);
                }
                ans[q.id] = arr; render(false);
            } else {
                ans[q.id] = o.v; render(false);
                setTimeout(function () { if (i < qs.length - 1) { i++; render(true); } }, 220);
            }
        });
        back.addEventListener('click', function () { if (i > 0) { i--; render(true); } });
        next.addEventListener('click', function () {
            if (next.disabled) return;
            if (i < qs.length - 1) { i++; render(true); }
            else { bar.style.width = '100%'; cfg.onDone(ans); }
        });
        render(false);
        return { reset: function () { i = 0; ans = {}; started = false; render(true); } };
    }
    window.Quiz = { run: run, esc: esc };
})();
