/* ============================================================
   PORTFOLIO PROTOTYPE — VIEW ROUTER + HUD CONTROLS
   ============================================================ */
(function () {
    'use strict';

    const THEME_KEY = 'portfolio-prototype-theme';

    const VIEWS = ['home', 'software', 'nooksuite', 'games', 'about'];
    const VIEW_META = {
        home: '00 / HOME.EXE',
        software: '01 / SOFTWARE.EXE',
        nooksuite: '01.1 / NOOKSUITE.CASE',
        games: '02 / GAMES.EXE',
        about: '03 / ABOUT.EXE'
    };
    const VIEW_LABEL = {
        home: '00 / HOME',
        software: '01 / SOFTWARE',
        nooksuite: '01.1 / CASE STUDY',
        games: '02 / GAME DEV',
        about: '03 / ABOUT'
    };
    const VIEW_TITLE = {
        home: 'Kabelo Rabalao — Software & Indie Games',
        software: 'Kabelo Rabalao — Software',
        nooksuite: 'Kabelo Rabalao — NookSuite case study',
        games: 'Kabelo Rabalao — Games',
        about: 'Kabelo Rabalao — About'
    };
    const NAV_VIEW = { nooksuite: 'software' };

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

        const navView = NAV_VIEW[view] || view;
        navLinks.forEach(function (link) {
            const active = link.dataset.nav === navView;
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

        document.title = VIEW_TITLE[view] || VIEW_TITLE.home;

        if (shouldScroll) {
            const top = document.querySelector('.workspace');
            if (top) {
                const rect = top.getBoundingClientRect();
                if (rect.top < 0) {
                    top.scrollIntoView({
                        behavior: reducedMotion.matches ? 'auto' : 'smooth',
                        block: 'start'
                    });
                }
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
    const FORM_ENDPOINT = contactForm ? (contactForm.dataset.endpoint || '').trim() : '';
    const FORM_DEFAULT_NOTE = FORM_ENDPOINT
        ? 'Send a message here, or use “email directly” to open your mail app.'
        : 'This opens your email app with the message ready to send.';

    function setFormStatus(message, state) {
        if (!formStatus) return;
        formStatus.textContent = message;
        if (state) {
            formStatus.dataset.state = state;
        } else {
            delete formStatus.dataset.state;
        }
    }

    function mailtoHref(name, email, message) {
        const subject = 'Portfolio contact — ' + name;
        const body = message + '\n\n—\n' + name + '\n' + email;
        return 'mailto:' + CONTACT_EMAIL +
            '?subject=' + encodeURIComponent(subject) +
            '&body=' + encodeURIComponent(body);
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

            if (!FORM_ENDPOINT) {
                window.location.href = mailtoHref(name, email, message);
                setFormStatus('Opening your email app — press send there to deliver the message.', 'success');
                return;
            }

            const submitButton = contactForm.querySelector('button[type="submit"]');
            const buttonLabel = submitButton ? submitButton.textContent : '';

            if (submitButton) {
                submitButton.disabled = true;
                submitButton.textContent = 'SENDING…';
            }
            contactForm.setAttribute('aria-busy', 'true');
            setFormStatus('Sending your message…', null);

            fetch(FORM_ENDPOINT, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    name: name,
                    email: email,
                    message: message,
                    _replyto: email,
                    _subject: 'Portfolio contact — ' + name,
                    _template: 'table',
                    _captcha: 'false',
                    _honey: ''
                })
            }).then(function (response) {
                return response.json().catch(function () { return {}; }).then(function (payload) {
                    if (!response.ok) throw new Error(payload.message || 'Send failed');
                    const sent = payload.success === true || payload.success === 'true';
                    if (!sent) throw new Error(payload.message || 'Send failed');
                    contactForm.reset();
                    setFormStatus('Message sent. I’ll get back to you soon.', 'success');
                });
            }).catch(function () {
                setFormStatus('Could not send automatically. Use “EMAIL DIRECTLY” and I’ll reply from there.', 'error');
            }).finally(function () {
                contactForm.removeAttribute('aria-busy');
                if (submitButton) {
                    submitButton.disabled = false;
                    submitButton.textContent = buttonLabel;
                }
            });
        });

        contactForm.addEventListener('input', function () {
            if (formStatus && formStatus.dataset.state) {
                setFormStatus(FORM_DEFAULT_NOTE, null);
            }
        });
    }

    /* --------------------------------------------------------
       COPY EMAIL
       -------------------------------------------------------- */
    const copyStatus = document.getElementById('copy-status');

    function fallbackCopy(text) {
        return new Promise(function (resolve, reject) {
            const area = document.createElement('textarea');
            area.value = text;
            area.setAttribute('readonly', '');
            area.style.position = 'fixed';
            area.style.top = '-9999px';
            document.body.appendChild(area);
            area.select();
            try {
                if (document.execCommand('copy')) {
                    resolve();
                } else {
                    reject(new Error('copy-failed'));
                }
            } catch (error) {
                reject(error);
            } finally {
                document.body.removeChild(area);
            }
        });
    }

    function copyEmail(text) {
        if (navigator.clipboard && window.isSecureContext) {
            return navigator.clipboard.writeText(text).catch(function () {
                return fallbackCopy(text);
            });
        }
        return fallbackCopy(text);
    }

    document.querySelectorAll('[data-copy-email]').forEach(function (button) {
        button.addEventListener('click', function () {
            const email = button.getAttribute('data-copy-email') || CONTACT_EMAIL;
            const original = button.textContent;

            copyEmail(email).then(function () {
                button.textContent = 'COPIED';
                button.dataset.state = 'copied';
                if (copyStatus) copyStatus.textContent = 'Email address copied to clipboard.';
                window.setTimeout(function () {
                    button.textContent = original;
                    delete button.dataset.state;
                }, 2000);
            }).catch(function () {
                button.textContent = 'COPY FAILED';
                button.dataset.state = 'error';
                if (copyStatus) copyStatus.textContent = 'Could not copy the email address.';
                window.setTimeout(function () {
                    button.textContent = original;
                    delete button.dataset.state;
                }, 2500);
            });
        });
    });

    /* --------------------------------------------------------
       STATUS BAR CLOCK/STATE
       -------------------------------------------------------- */
    if (statusLeft) {
        window.addEventListener('online', function () { statusLeft.textContent = 'CONNECTION RESTORED'; });
        window.addEventListener('offline', function () { statusLeft.textContent = 'OFFLINE / LOCAL'; });
    }
})();
