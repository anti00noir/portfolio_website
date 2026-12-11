/* ============================================================
   PORTFOLIO PROTOTYPE — VIEW ROUTER + HUD CONTROLS
   ============================================================ */
(function () {
    'use strict';

    const THEME_KEY = 'portfolio-prototype-theme';

    const VIEWS = ['home', 'software', 'games', 'about'];
    const VIEW_META = {
        home: '00 / HOME.EXE',
        software: '01 / SOFTWARE.EXE',
        games: '02 / GAMES.EXE',
        about: '03 / ABOUT.EXE'
    };
    const VIEW_LABEL = {
        home: '00 / HOME',
        software: '01 / SOFTWARE',
        games: '02 / GAME DEV',
        about: '03 / ABOUT'
    };

    const body = document.body;
    const navLinks = Array.from(document.querySelectorAll('[data-nav]'));
    const viewSections = Array.from(document.querySelectorAll('.view[data-view]'));
    const contentFile = document.getElementById('content-file');
    const statusView = document.getElementById('status-view');
    const statusLeft = document.getElementById('status-left');
    const themeToggle = document.getElementById('theme-toggle');
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    const modeButtons = Array.from(document.querySelectorAll('.mode-btn'));
    const modelArt = document.querySelector('.model-art');
    const modelCaption = document.querySelector('.model-caption');
    const MODEL_CAPTIONS = {
        model: 'MERA / PROFILE_MODEL',
        wire: 'MERA / WIREFRAME'
    };

    /* --------------------------------------------------------
       THEME
       -------------------------------------------------------- */
    function readTheme() {
        try {
            const saved = localStorage.getItem(THEME_KEY);
            if (saved === 'dark' || saved === 'light') return saved;
        } catch (e) {}
        return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    }

    function applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);

        if (themeToggle) {
            const isDark = theme === 'dark';
            themeToggle.textContent = isDark ? 'LIGHT' : 'DARK';
            themeToggle.setAttribute('aria-pressed', String(isDark));
            themeToggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
            themeToggle.title = isDark ? 'Switch to light mode' : 'Switch to dark mode';
        }

        if (themeMeta) {
            themeMeta.setAttribute('content', theme === 'dark' ? '#0e0e0e' : '#f2efe8');
        }

        try {
            localStorage.setItem(THEME_KEY, theme);
        } catch (e) {}
    }

    applyTheme(readTheme());

    if (themeToggle) {
        themeToggle.addEventListener('click', function () {
            const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            applyTheme(next);
        });
    }

    /* --------------------------------------------------------
       MODEL / WIREFRAME TOGGLE
       -------------------------------------------------------- */
    const profileModels = {
        model: document.querySelector('.profile-model--solid'),
        wire: document.querySelector('.profile-model--wire')
    };
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    function syncModelRotation(mode) {
        Object.keys(profileModels).forEach(function (key) {
            const el = profileModels[key];
            if (!el) return;
            if (key === mode && !reducedMotion.matches) {
                el.setAttribute('auto-rotate', '');
            } else {
                el.removeAttribute('auto-rotate');
            }
        });
    }

    if (reducedMotion.matches) {
        Object.keys(profileModels).forEach(function (key) {
            const el = profileModels[key];
            if (el) el.removeAttribute('auto-rotate');
        });
    }

    reducedMotion.addEventListener('change', function () {
        syncModelRotation(modelArt ? modelArt.getAttribute('data-model-mode') : 'model');
    });

    syncModelRotation(modelArt ? modelArt.getAttribute('data-model-mode') : 'model');

    modeButtons.forEach(function (btn) {
        btn.addEventListener('click', function () {
            const mode = btn.dataset.mode;
            if (!mode || !modelArt) return;

            modelArt.setAttribute('data-model-mode', mode);
            if (modelCaption) modelCaption.textContent = MODEL_CAPTIONS[mode] || MODEL_CAPTIONS.model;
            syncModelRotation(mode);
            modeButtons.forEach(function (other) {
                const active = other === btn;
                other.classList.toggle('is-active', active);
                other.setAttribute('aria-pressed', String(active));
            });
        });
    });

    /* --------------------------------------------------------
       ROUTER
       -------------------------------------------------------- */
    function viewFromHash() {
        const raw = window.location.hash.replace(/^#/, '').toLowerCase();
        return VIEWS.indexOf(raw) !== -1 ? raw : 'home';
    }

    function renderView(view, options) {
        const shouldScroll = !options || options.scroll !== false;

        viewSections.forEach(function (section) {
            section.hidden = section.dataset.view !== view;
        });

        navLinks.forEach(function (link) {
            const active = link.dataset.nav === view;
            link.classList.toggle('is-active', active);
            if (active) {
                link.setAttribute('aria-current', 'page');
            } else {
                link.removeAttribute('aria-current');
            }
        });

        body.setAttribute('data-view', view);

        if (contentFile) contentFile.textContent = VIEW_META[view] || VIEW_META.home;
        if (statusView) statusView.textContent = VIEW_LABEL[view] || VIEW_LABEL.home;

        if (statusLeft) {
            statusLeft.textContent = view === 'home' ? 'SYSTEM READY' : 'VIEW LOADED / ' + view.toUpperCase();
        }

        document.title = view === 'home'
            ? 'Kabelo Rabalao — Software & Indie Games'
            : 'Kabelo Rabalao — ' + view.charAt(0).toUpperCase() + view.slice(1);

        if (shouldScroll) {
            const top = document.querySelector('.workspace');
            if (top) {
                const rect = top.getBoundingClientRect();
                if (rect.top < 0) top.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
    }

    function onHashChange() {
        renderView(viewFromHash(), { scroll: true });
    }

    renderView(viewFromHash(), { scroll: false });
    window.addEventListener('hashchange', onHashChange);

    /* --------------------------------------------------------
       CONTACT FORM
       -------------------------------------------------------- */
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');
    const CONTACT_EMAIL = 'kabelorabalao.dev@outlook.com';
    const FORM_DEFAULT_NOTE = 'This opens your email app with the message ready to send.';

    function setFormStatus(message, state) {
        if (!formStatus) return;
        formStatus.textContent = message;
        if (state) {
            formStatus.dataset.state = state;
        } else {
            delete formStatus.dataset.state;
        }
    }

    if (contactForm) {
        contactForm.addEventListener('submit', function (event) {
            event.preventDefault();

            if (!contactForm.reportValidity()) return;

            const data = new FormData(contactForm);
            const name = String(data.get('name') || '').trim();
            const email = String(data.get('email') || '').trim();
            const message = String(data.get('message') || '').trim();

            if (!name || !email || !message) {
                setFormStatus('Please fill in your name, email, and message.', 'error');
                return;
            }

            const subject = 'Portfolio contact — ' + name;
            const body = message + '\n\n—\n' + name + '\n' + email;
            const href = 'mailto:' + CONTACT_EMAIL +
                '?subject=' + encodeURIComponent(subject) +
                '&body=' + encodeURIComponent(body);

            window.location.href = href;
            setFormStatus('Opening your email app — press send there to deliver the message.', 'success');
        });

        contactForm.addEventListener('input', function () {
            if (formStatus && formStatus.dataset.state) {
                setFormStatus(FORM_DEFAULT_NOTE, null);
            }
        });
    }

    /* --------------------------------------------------------
       STATUS BAR CLOCK/STATE
       -------------------------------------------------------- */
    if (statusLeft) {
        window.addEventListener('online', function () { statusLeft.textContent = 'CONNECTION RESTORED'; });
        window.addEventListener('offline', function () { statusLeft.textContent = 'OFFLINE / LOCAL'; });
    }
})();
