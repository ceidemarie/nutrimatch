/* =====================================================================
   NUTRIMATCH — site logic
   You should not need to edit this file. Content lives in data.js.
   ===================================================================== */
(() => {
    'use strict';

    const $ = (sel, root = document) => root.querySelector(sel);

    // ---------------------------------------------------------------
    // 1. Membership state
    //    Stripe sends subscribers back to  yoursite/?subscribed=true
    // ---------------------------------------------------------------
    const PRO_KEY = 'nutrimatch_pro_session';
    const params = new URLSearchParams(window.location.search);
    const justSubscribed = params.get('subscribed') === 'true';
    let isPro = justSubscribed;

    try {
        if (justSubscribed) sessionStorage.setItem(PRO_KEY, 'true');
        isPro = sessionStorage.getItem(PRO_KEY) === 'true';
    } catch (e) { /* storage blocked: fall back to the URL flag only */ }

    const state = { category: 'All', query: '' };

    // ---------------------------------------------------------------
    // 2. Shared style snippets (change a look in ONE place)
    // ---------------------------------------------------------------
    const CTA = 'bg-accent-400 hover:bg-accent-500 text-slate-900 font-bold rounded-xl transition shadow-md cursor-pointer';
    const TAG = 'text-[11px] font-semibold text-brand-800 bg-brand-50 px-2.5 py-1 rounded-md border border-brand-200';

    const skeleton = (lines = 3) => Array.from({ length: lines }, (_, i) =>
        `<div class="h-3 rounded bg-slate-300 ${i === lines - 1 ? 'w-2/3' : 'w-full'}"></div>`).join('');

    const lockOverlay = (title, text) => `
        <div class="absolute inset-0 bg-slate-900/45 backdrop-blur-[2px] flex flex-col items-center justify-center p-6 text-center text-white space-y-2">
            <div class="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-lg">🔒</div>
            <h4 class="font-bold text-sm sm:text-base">${title}</h4>
            <p class="text-xs text-slate-100 max-w-sm">${text}</p>
            <button type="button" data-action="upgrade" class="${CTA} mt-2 px-5 py-2.5 text-xs">Unlock for ${SITE.price}/mo</button>
        </div>`;

    // ---------------------------------------------------------------
    // 3. Navigation (each tab is a #link, so Back/Forward work)
    // ---------------------------------------------------------------
    function renderNav() {
        $('#nav').innerHTML = TABS.map(t =>
            `<a href="#${t.id}" id="nav-${t.id}" class="nav-tab">${t.label}</a>`).join('');
    }

    function showTab(id) {
        if (!TABS.some(t => t.id === id)) id = TABS[0].id;
        TABS.forEach(t => {
            const section = $('#tab-' + t.id);
            if (section) section.classList.toggle('hidden', t.id !== id);
            const link = $('#nav-' + t.id);
            if (link) {
                if (t.id === id) link.setAttribute('aria-current', 'page');
                else link.removeAttribute('aria-current');
            }
        });
        window.scrollTo({ top: 0 });
    }

    function renderIntros() {
        TABS.filter(t => t.title).forEach(t => {
            const el = $(`#tab-${t.id} [data-intro]`);
            if (el) el.innerHTML = `<h2 class="text-2xl font-bold text-slate-900">${t.title}</h2>
                <p class="text-slate-600 text-sm">${t.intro}</p>`;
        });
    }

    // ---------------------------------------------------------------
    // 4. Membership button + banner
    // ---------------------------------------------------------------
    function updateMembershipUI() {
        const btn = $('#membershipBtn');
        const banner = $('#bannerMembershipBtn');

        if (isPro) {
            btn.className = 'inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold border border-brand-200 bg-brand-50 text-brand-800 cursor-default';
            btn.innerHTML = '<span class="w-2 h-2 rounded-full bg-brand-500 animate-pulse"></span><span>NutriMatch Pro active</span>';
            banner.className = 'px-6 py-3 bg-brand-600 text-white font-bold text-sm rounded-xl shadow-md whitespace-nowrap cursor-default';
            banner.textContent = 'Pro active ✓';
        } else {
            btn.className = `inline-flex items-center gap-2 px-4 py-2 text-xs rounded-full ${CTA}`;
            btn.innerHTML = `<span>Go Pro · ${SITE.price}/mo</span>`;
            banner.className = `px-6 py-3 text-sm whitespace-nowrap ${CTA}`;
            banner.textContent = `Join NutriMatch Pro (${SITE.price}/mo)`;
        }
    }

    function upgrade() {
        if (isPro) toast('You are already subscribed to NutriMatch Pro!');
        else window.location.href = SITE.stripeLink;
    }

    let toastTimer;
    function toast(message) {
        const el = $('#toast');
        el.textContent = message;
        el.classList.remove('hidden');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => el.classList.add('hidden'), 6000);
    }

    // ---------------------------------------------------------------
    // 5. Symptoms & Remedies
    // ---------------------------------------------------------------
    function renderFilters() {
        const cats = ['All', ...new Set(SYMPTOMS.map(s => s.category))];
        $('#filters').innerHTML =
            '<span class="text-xs font-semibold text-slate-500 mr-1 whitespace-nowrap">Filter:</span>' +
            cats.map(c => `<button type="button" class="chip" data-action="filter" data-category="${c}" aria-pressed="${c === state.category}">${c}</button>`).join('');
    }

    function syncFilters() {
        document.querySelectorAll('#filters .chip').forEach(b =>
            b.setAttribute('aria-pressed', String(b.dataset.category === state.category)));
    }

    function symptomCard(s) {
        if (!s.isFree && !isPro) {
            // Locked: real details are NOT placed on the page, only a placeholder
            return `
            <div class="relative overflow-hidden bg-white rounded-2xl p-6 border border-slate-200 shadow-sm min-h-[260px]">
                <div class="blur-[3px] select-none pointer-events-none space-y-4 opacity-60" aria-hidden="true">
                    <div class="flex justify-between items-start">
                        <h3 class="font-bold text-slate-900 text-lg">${s.title}</h3>
                        <span class="${TAG}">${s.category}</span>
                    </div>
                    <div class="space-y-2">${skeleton(2)}</div>
                    <div class="bg-slate-50 p-3 rounded-xl border border-slate-100 space-y-2">${skeleton(3)}</div>
                    <div class="space-y-2">${skeleton(2)}</div>
                </div>
                ${lockOverlay(s.title, 'Pro content. Unlock exact portions, RDAs, bio-hacks & remedies.')}
            </div>`;
        }

        return `
        <div class="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between hover:border-brand-200 transition-colors">
            <div class="space-y-3">
                <div class="flex justify-between items-start gap-2">
                    <h3 class="font-bold text-slate-900 text-lg">${s.title}</h3>
                    <span class="${TAG} shrink-0">${s.category}</span>
                </div>
                <p class="text-[13px] text-slate-600"><strong>Key deficiency:</strong> ${s.deficiency}</p>

                <div class="bg-slate-50 p-3 rounded-xl border border-slate-200/80 space-y-1 text-[13px]">
                    <span class="font-bold text-slate-800 block">📊 Recommended daily amount (RDA target):</span>
                    <p class="text-slate-600 leading-relaxed font-medium">${s.rda}</p>
                </div>

                <div class="bg-brand-50/70 p-3.5 rounded-xl border border-brand-100 space-y-1 text-[13px]">
                    <span class="font-bold text-brand-900 block">🎯 Exact food portion & nutrient content:</span>
                    <p class="text-slate-700 leading-relaxed">${s.portion}</p>
                </div>

                <div class="bg-slate-50 p-3.5 rounded-xl border border-slate-200/80 space-y-1 text-[13px]">
                    <span class="font-bold text-slate-800 block">🧪 Bioavailability bio-hack:</span>
                    <p class="text-slate-600 leading-relaxed">${s.biohack}</p>
                </div>
            </div>
            <div class="pt-3 mt-4 border-t border-slate-100 text-[13px] text-slate-600">
                <span class="font-bold text-brand-800 block mb-1">🍵 Traditional herbal practice:</span>
                <p class="leading-relaxed">${s.herbal}</p>
            </div>
        </div>`;
    }

    function renderSymptoms() {
        const q = state.query;
        const list = SYMPTOMS.filter(s => {
            const inCategory = state.category === 'All' || s.category === state.category;
            const inSearch = !q || [s.title, s.deficiency, s.portion].some(t => t.toLowerCase().includes(q));
            return inCategory && inSearch;
        });

        $('#symptomsGrid').innerHTML = list.length
            ? list.map(symptomCard).join('')
            : '<div class="col-span-full py-12 text-center text-slate-500 text-sm">No symptoms match your search or filter. Try a different word or choose “All”.</div>';
    }

    // ---------------------------------------------------------------
    // 6. Recent Discoveries
    // ---------------------------------------------------------------
    function articleCard(a) {
        const locked = !a.isFree && !isPro;
        const header = `
            <div class="flex items-center justify-between gap-2 text-xs text-slate-500">
                <span class="${TAG}">${a.category}</span>
                <span>Published ${a.date}</span>
            </div>
            <h3 class="text-lg font-bold text-slate-900">${a.title}</h3>`;

        if (locked) {
            return `
            <article class="relative overflow-hidden bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                <div class="blur-[4px] select-none pointer-events-none opacity-50 space-y-4" aria-hidden="true">
                    ${header}
                    <div class="space-y-2">${skeleton(4)}</div>
                    <div class="bg-slate-50 p-3 rounded-xl border border-slate-100 space-y-2">${skeleton(2)}</div>
                    <div class="bg-brand-50/60 p-4 rounded-xl border border-brand-100 space-y-2">${skeleton(3)}</div>
                </div>
                ${lockOverlay(a.title, a.teaser || 'Unlock the clinical breakdown, scientific references, and exact steps with Pro.')}
            </article>`;
        }

        return `
        <article class="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
            ${header}
            <p class="text-sm text-slate-600 leading-relaxed">${a.summary}</p>
            <div class="bg-slate-50 p-3 rounded-xl border border-slate-100 text-xs text-slate-600">
                📚 <strong>Scientific reference:</strong> <em>${a.reference}</em>
            </div>
            <div class="bg-brand-50/70 p-4 rounded-xl border border-brand-100 space-y-2 text-[13px]">
                <strong class="text-brand-900 text-sm block">💡 What this means & how to use it:</strong>
                <p class="text-slate-700"><strong>The benefit:</strong> ${a.benefit}</p>
                <p class="text-slate-700"><strong>How to implement:</strong> ${a.implement}</p>
            </div>
        </article>`;
    }

    function renderArticles() {
        $('#articlesList').innerHTML = ARTICLES.map(articleCard).join('');
    }

    // ---------------------------------------------------------------
    // 7. Weekly Recipes
    // ---------------------------------------------------------------
    function recipeCard(r) {
        return `
        <div class="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
            ${r.image ? `<img src="${r.image}" alt="${r.imageAlt || r.title}" loading="lazy" class="w-full max-w-xs mx-auto aspect-square object-cover rounded-xl">` : ''}
            <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-slate-100 pb-3">
                <div>
                    <h3 class="font-bold text-slate-900 text-xl">${r.title}</h3>
                    <p class="text-xs text-brand-700 font-bold">${r.category}</p>
                </div>
                <span class="text-xs bg-slate-100 text-slate-600 font-medium px-3 py-1 rounded-full">⏱️ ${r.prepTime} | 🍽️ ${r.servings}</span>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div class="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-2 text-[13px]">
                    <strong class="text-slate-800 block text-sm">🥣 Master ingredients:</strong>
                    <ul class="list-disc pl-4 text-slate-600 space-y-1">${r.baseIngredients.map(i => `<li>${i}</li>`).join('')}</ul>
                </div>
                <div class="bg-brand-50/70 p-4 rounded-xl border border-brand-100 space-y-2 text-[13px]">
                    <strong class="text-brand-900 block text-sm">🔄 Dietary substitutions & swaps:</strong>
                    <ul class="space-y-1.5 text-slate-700">${r.substitutions.map(s => `<li><strong>${s.ingredient}:</strong> ${s.option}</li>`).join('')}</ul>
                </div>
            </div>

            <div class="text-[13px] text-slate-600 space-y-2 pt-2 border-t border-slate-100">
                <strong class="text-slate-900 block text-sm">👩‍🍳 Step-by-step instructions:</strong>
                <ol class="list-decimal pl-4 space-y-1 leading-relaxed">${r.instructions.map(s => `<li>${s}</li>`).join('')}</ol>
            </div>

            <div class="p-3 bg-brand-50 rounded-xl border border-brand-200 text-[13px] text-brand-900">
                💡 <strong>NutriMatch benefit:</strong> ${r.benefit}
            </div>
        </div>`;
    }

    function recipeLockCard() {
        return `
        <div class="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm text-center space-y-6 max-w-xl mx-auto my-6 w-full">
            <div class="w-16 h-16 bg-brand-50 rounded-2xl flex items-center justify-center mx-auto text-3xl">🔒</div>
            <div class="space-y-2">
                <h3 class="font-bold text-slate-900 text-2xl">Unlock weekly therapeutic recipes</h3>
                <p class="text-slate-600 text-sm">Get full access to gut-friendly, therapeutic meal plans with exact dietary substitutions (GF, Vegan, Regular) for just <span class="font-bold text-slate-900">${SITE.price}/month</span>.</p>
            </div>
            <div class="pt-2 space-y-3">
                <button type="button" data-action="upgrade" class="${CTA} w-full py-3 px-6">Upgrade now (${SITE.price}/mo)</button>
                <p class="text-xs text-slate-500">Cancel anytime. Instant access to all current and future weekly meal plans.</p>
            </div>
        </div>`;
    }

    function renderRecipes() {
        const visible = RECIPES.filter(r => r.isFree || isPro);
        const hasLocked = !isPro && RECIPES.some(r => !r.isFree);
        $('#recipesGrid').innerHTML = visible.map(recipeCard).join('') + (hasLocked ? recipeLockCard() : '');
    }

    // ---------------------------------------------------------------
    // 8. Legal pop-up
    // ---------------------------------------------------------------
    function toggleLegal(show) {
        $('#legalModal').classList.toggle('hidden', !show);
        document.body.classList.toggle('overflow-hidden', show);
    }

    // ---------------------------------------------------------------
    // 9. Events (one listener for every button)
    // ---------------------------------------------------------------
    document.addEventListener('click', e => {
        const el = e.target.closest('[data-action]');
        if (el) {
            switch (el.dataset.action) {
                case 'upgrade':     upgrade(); break;
                case 'filter':      state.category = el.dataset.category; syncFilters(); renderSymptoms(); break;
                case 'legal-open':  toggleLegal(true); break;
                case 'legal-close': toggleLegal(false); break;
            }
            return;
        }
        if (e.target.id === 'legalModal') toggleLegal(false);   // click on dark backdrop
    });

    document.addEventListener('keydown', e => { if (e.key === 'Escape') toggleLegal(false); });
    $('#searchInput').addEventListener('input', e => { state.query = e.target.value.toLowerCase().trim(); renderSymptoms(); });
    window.addEventListener('hashchange', () => showTab(window.location.hash.slice(1)));

    // ---------------------------------------------------------------
    // 10. Start-up
    // ---------------------------------------------------------------
    document.querySelectorAll('[data-price]').forEach(el => { el.textContent = SITE.price; });
    $('#year').textContent = new Date().getFullYear();

    renderNav();
    renderIntros();
    renderFilters();
    updateMembershipUI();
    renderSymptoms();
    renderArticles();
    renderRecipes();
    showTab(window.location.hash.slice(1));

    if (justSubscribed) {
        window.history.replaceState({}, document.title, window.location.pathname + window.location.hash);
        toast('Welcome to NutriMatch Pro! Your subscription is now active.');
    }
})();
