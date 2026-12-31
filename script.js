/**
 * Milan Rathod Premium Python Developer Portfolio
 * script.js Complete Animation & Interaction System
 */

(function () {
    'use strict';
    // ──────────────────────────────────────────────
    // 0. Theme Toggle
    // ──────────────────────────────────────────────
    const themeToggleBtn = document.getElementById('themeToggleBtn');
    if (themeToggleBtn) {
        const icon = themeToggleBtn.querySelector('i');
        if (localStorage.getItem('theme') === 'dark') {
            document.body.classList.add('dark-mode');
            if (icon) {
                icon.classList.remove('fa-moon');
                icon.classList.add('fa-sun');
            }
        }
        themeToggleBtn.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            const isDark = document.body.classList.contains('dark-mode');
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
            if (icon) {
                icon.classList.toggle('fa-sun', isDark);
                icon.classList.toggle('fa-moon', !isDark);
            }
        });
    }

    // Keep the most recently selected contact icon highlighted.
    const contactInfoItems = document.querySelectorAll('.contact-info-item');
    contactInfoItems.forEach((item) => {
        item.addEventListener('click', () => {
            contactInfoItems.forEach((contactItem) => {
                contactItem.classList.toggle('is-selected', contactItem === item);
            });
        });
    });

    const recruiterContactLinks = document.querySelectorAll('.recruiter-contact a');
    recruiterContactLinks.forEach((link) => {
        link.addEventListener('click', () => {
            recruiterContactLinks.forEach((contactLink) => {
                contactLink.classList.toggle('is-selected', contactLink === link);
            });
        });
    });

    // ──────────────────────────────────────────────
    // 2. Mouse Glow
    // ──────────────────────────────────────────────
    (function initMouseGlow() {
        const glow = document.getElementById('mouseGlow');
        const navLinks = document.querySelectorAll('.nav-link');

        document.addEventListener('mousemove', (e) => {
            if (glow) {
                glow.style.left = e.clientX + 'px';
                glow.style.top = e.clientY + 'px';
            }

            navLinks.forEach(link => {
                const rect = link.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                link.style.setProperty('--lx', `${x}px`);
                link.style.setProperty('--ly', `${y}px`);
            });

            document.querySelectorAll('.project-card').forEach(card => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                card.style.setProperty('--card-mouse-x', `${x}px`);
                card.style.setProperty('--card-mouse-y', `${y}px`);
            });
        }, { passive: true });
    })();

    // ──────────────────────────────────────────────
    // 3. Navbar Scroll Behavior, Active Glider & ScrollSpy
    // ──────────────────────────────────────────────
    (function initNavbar() {
        const header = document.getElementById('navHeader');
        const navLogo = document.querySelector('.nav-logo');
        const navLinksContainer = document.getElementById('navLinks');
        const hamburger = document.getElementById('navHamburger');
        const drawer = document.getElementById('mobileDrawer');
        const drawerClose = document.getElementById('mobileDrawerClose');
        const progressBar = document.getElementById('scrollProgressBar');
        const backToTop = document.getElementById('backToTop');
        const navLinks = document.querySelectorAll('.nav-link');
        const sections = document.querySelectorAll('section[id]');
        const mobileLinks = document.querySelectorAll('.mobile-nav-link');

        // Animated Sliding Capsule Glider inside taskbar
        let glider = null;
        let hoveredLink = null;
        if (navLinksContainer) {
            glider = document.createElement('span');
            glider.className = 'nav-pill-glider';
            glider.setAttribute('aria-hidden', 'true');
            navLinksContainer.prepend(glider);
        }

        function positionGlider(targetLink) {
            if (!navLinksContainer || !glider || !targetLink) return;
            const width = targetLink.offsetWidth;
            const left = targetLink.offsetLeft;
            if (!width) return;

            navLinksContainer.classList.add('has-glider');
            navLinksContainer.dataset.activeSection = targetLink.dataset.section || 'home';
            navLinks.forEach(l => l.classList.toggle('glider-target', l === targetLink));
            glider.style.width = `${width}px`;
            glider.style.transform = `translateX(${left}px)`;
            glider.classList.add('visible');
        }

        function syncActiveGlider() {
            const target = hoveredLink || navLinksContainer?.querySelector('.nav-link.active') || navLinks[0];
            if (target) positionGlider(target);
        }

        navLinks.forEach(link => {
            link.addEventListener('mouseenter', () => {
                hoveredLink = link;
                positionGlider(link);
            });
            link.addEventListener('click', () => {
                navLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
                hoveredLink = null;
                positionGlider(link);
            });
        });

        if (navLinksContainer) {
            navLinksContainer.addEventListener('mouseleave', () => {
                hoveredLink = null;
                syncActiveGlider();
            });
        }

        if (navLogo) {
            navLogo.addEventListener('click', () => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }

        syncActiveGlider();
        window.addEventListener('load', syncActiveGlider);
        window.addEventListener('resize', syncActiveGlider, { passive: true });
        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(syncActiveGlider).catch(() => {});
        }
        if ('ResizeObserver' in window && navLinksContainer) {
            new ResizeObserver(syncActiveGlider).observe(navLinksContainer);
        }

        // Scroll progress + back-to-top + spy
        window.addEventListener('scroll', () => {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;

            // Scroll progress bar
            if (progressBar && docHeight > 0) {
                progressBar.style.width = (scrollTop / docHeight * 100) + '%';
            }

            // Header style
            if (header) {
                header.classList.toggle('scrolled', scrollTop > 40);
            }

            // Back-to-top
            if (backToTop) {
                backToTop.classList.toggle('visible', scrollTop > 350);
            }

            // ScrollSpy
            let current = 'home';
            sections.forEach(section => {
                if (scrollTop >= section.offsetTop - 110) {
                    current = section.getAttribute('id');
                }
            });
            let activeChanged = false;
            navLinks.forEach(link => {
                const isMatch = link.dataset.section === current;
                if (link.classList.contains('active') !== isMatch) activeChanged = true;
                link.classList.toggle('active', isMatch);
            });
            if (activeChanged && !hoveredLink) {
                syncActiveGlider();
            }
            mobileLinks.forEach(link => {
                const href = link.getAttribute('href');
                link.classList.toggle('active', href === '#' + current);
            });
        }, { passive: true });

        // Hamburger
        function openDrawer() {
            if (!drawer || !hamburger) return;
            drawer.classList.add('open');
            drawer.removeAttribute('aria-hidden');
            hamburger.classList.add('open');
            hamburger.setAttribute('aria-expanded', 'true');
            document.body.style.overflow = 'hidden';
        }
        function closeDrawer() {
            if (!drawer || !hamburger) return;
            drawer.classList.remove('open');
            drawer.setAttribute('aria-hidden', 'true');
            hamburger.classList.remove('open');
            hamburger.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        }

        if (hamburger && drawer) hamburger.addEventListener('click', openDrawer);
        if (drawerClose && drawer) drawerClose.addEventListener('click', closeDrawer);

        mobileLinks.forEach(link => link.addEventListener('click', closeDrawer));

        document.addEventListener('click', (e) => {
            if (drawer && hamburger && drawer.classList.contains('open') && !drawer.contains(e.target) && !hamburger.contains(e.target)) {
                closeDrawer();
            }
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && drawer && drawer.classList.contains('open')) {
                closeDrawer();
            }
        });
    })();

    // ──────────────────────────────────────────────
    // 4. Reveal on Scroll (IntersectionObserver)
    // ──────────────────────────────────────────────
    (function initReveal() {
        if (!('IntersectionObserver' in window)) {
            document.querySelectorAll('.reveal-up, .reveal-fade, .section').forEach(el => {
                el.classList.add('revealed');
                if (el.classList.contains('section')) el.classList.add('in-view');
            });
            return;
        }
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    if (entry.target.classList.contains('section')) {
                        entry.target.classList.add('in-view');
                    } else {
                        observer.unobserve(entry.target);
                    }
                } else if (entry.target.classList.contains('section')) {
                    // Optional: remove in-view if we want it to trigger again
                    // entry.target.classList.remove('in-view');
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

        document.querySelectorAll('.reveal-up, .reveal-fade, .section').forEach(el => observer.observe(el));
    })();

    // ──────────────────────────────────────────────
    // 5. Animated Stat Counters
    // ──────────────────────────────────────────────
    (function initCounters() {
        const stats = document.querySelectorAll('.stat-num');
        if (!stats.length) return;

        function animateCount(el) {
            const target = parseFloat(el.dataset.count || 0);
            if (Number.isNaN(target)) return;
            if (el._countRaf) cancelAnimationFrame(el._countRaf);
            const isDecimal = el.dataset.decimal === 'true';
            const duration = 1100;
            const start = performance.now();

            function step(now) {
                const liveTarget = parseFloat(el.dataset.count || target);
                const finalTarget = Number.isNaN(liveTarget) ? target : liveTarget;
                const pct = Math.min((now - start) / duration, 1);
                const eased = 1 - Math.pow(1 - pct, 3);
                el.textContent = isDecimal
                    ? (finalTarget * eased).toFixed(2)
                    : Math.floor(finalTarget * eased);
                if (pct < 1) {
                    el._countRaf = requestAnimationFrame(step);
                } else {
                    el._countRaf = null;
                    el.textContent = isDecimal ? finalTarget.toFixed(2) : finalTarget;
                }
            }
            el._countRaf = requestAnimationFrame(step);
        }

        if (!('IntersectionObserver' in window)) {
            stats.forEach(animateCount);
            return;
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCount(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });

        stats.forEach(el => observer.observe(el));
    })();

    function observeAnimateOnce(elements, threshold = 0.2) {
        const list = (elements instanceof NodeList || Array.isArray(elements))
            ? Array.from(elements).filter(Boolean)
            : (elements ? [elements] : []);
        if (!list.length) return;
        if (!('IntersectionObserver' in window)) {
            list.forEach(el => el.classList.add('animate'));
            return;
        }
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold });
        list.forEach(el => observer.observe(el));
    }

    // ──────────────────────────────────────────────
    // 6. CGPA Ring Animation
    // ──────────────────────────────────────────────
    observeAnimateOnce(document.querySelector('.cgpa-ring-fill'), 0.3);

    // ──────────────────────────────────────────────
    // 7. Semester Bars Animation
    // ──────────────────────────────────────────────
    observeAnimateOnce(document.querySelectorAll('.sem-fill'), 0.2);

    // ──────────────────────────────────────────────
    // 8. GitHub Language Bars Animation
    // ──────────────────────────────────────────────
    observeAnimateOnce(document.querySelectorAll('.glb-fill'), 0.2);

    // ──────────────────────────────────────────────
    // 9. Project 3D Tilt Effect
    // ──────────────────────────────────────────────
    (function initTilt() {
        if (window.matchMedia('(hover: none)').matches) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        document.addEventListener('mousemove', (e) => {
            const card = e.target && typeof e.target.closest === 'function' ? e.target.closest('.tilt-card') : null;
            if (!card) return;
            const rect = card.getBoundingClientRect();
            const cx = rect.left + rect.width / 2;
            const cy = rect.top + rect.height / 2;
            const dx = (e.clientX - cx) / (rect.width / 2);
            const dy = (e.clientY - cy) / (rect.height / 2);
            const rotX = -dy * 6;
            const rotY = dx * 6;
            card.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-6px)`;
        });
        document.addEventListener('mouseout', e => {
            const card = e.target && typeof e.target.closest === 'function' ? e.target.closest('.tilt-card') : null;
            if (!card || (e.relatedTarget && card.contains(e.relatedTarget))) return;
            card.style.transform = '';
        });
    })();

    // ──────────────────────────────────────────────
    // 10. Project Filter
    // ──────────────────────────────────────────────
    (function initProjectFilter() {
        const filterBtns = document.querySelectorAll('[data-filter]');
        if (!filterBtns.length) return;

        function projectMatches(tags, filter) {
            if (filter === 'all') return true;
            if (filter === 'ai') return /\b(ai|openai|rag|llm|nlp)\b/.test(tags);
            if (filter === 'frontend') return /\b(frontend|html|html5|css|css3|javascript)\b/.test(tags);
            return tags.split(/\s+/).includes(filter);
        }

        function refreshProjectCounts() {
            const cards = Array.from(document.querySelectorAll('#projectGrid .project-card'));
            filterBtns.forEach(btn => {
                const countEl = btn.querySelector('.fp-count');
                if (!countEl) return;
                const f = btn.dataset.filter;
                countEl.textContent = cards.filter(c => projectMatches((c.dataset.tags || '').toLowerCase(), f)).length;
            });
        }
        window.refreshProjectFilterCounts = refreshProjectCounts;
        refreshProjectCounts();

        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const filter = btn.dataset.filter;

                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                document.querySelectorAll('#projectGrid .project-card').forEach(card => {
                    const tags = (card.dataset.tags || '').toLowerCase();
                    if (projectMatches(tags, filter)) {
                        card.classList.remove('hidden');
                    } else {
                        card.classList.add('hidden');
                    }
                });
            });
        });
    })();

    // ──────────────────────────────────────────────
    // 11. Certificate Filter
    // ──────────────────────────────────────────────
    (function initCertFilter() {
        const filterBtns = document.querySelectorAll('[data-cert-filter]');
        if (!filterBtns.length) return;

        function refreshCertCounts() {
            const cards = Array.from(document.querySelectorAll('#certGrid .cert-card'));
            filterBtns.forEach(btn => {
                const countEl = btn.querySelector('.fp-count');
                if (!countEl) return;
                const f = (btn.dataset.certFilter || '').toLowerCase();
                countEl.textContent = f === 'all'
                    ? cards.length
                    : cards.filter(c => (c.dataset.certTags || '').toLowerCase().includes(f)).length;
            });
        }
        window.refreshCertFilterCounts = refreshCertCounts;
        refreshCertCounts();

        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const filter = (btn.dataset.certFilter || '').toLowerCase();

                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                document.querySelectorAll('#certGrid .cert-card').forEach(card => {
                    const tags = (card.dataset.certTags || '').toLowerCase();
                    if (filter === 'all' || tags.includes(filter)) {
                        card.classList.remove('hidden');
                    } else {
                        card.classList.add('hidden');
                    }
                });
            });
        });
    })();

    // ──────────────────────────────────────────────
    // 11b. Education Filter (All / Pursuing / Completed)
    // ──────────────────────────────────────────────
    (function initEduFilter() {
        const filterBtns = document.querySelectorAll('[data-edu-filter]');
        if (!filterBtns.length) return;

        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const filter = btn.dataset.eduFilter;
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                document.querySelectorAll('#education .timeline-item').forEach((item, idx) => {
                    const status = (item.dataset.eduStatus || '').toLowerCase();
                    if (filter === 'all' || status === filter) {
                        item.classList.remove('hidden', 'edu-filter-enter');
                        void item.offsetWidth;
                        item.style.setProperty('--delay', `${idx * 0.07}s`);
                        item.classList.add('edu-filter-enter');
                    } else {
                        item.classList.add('hidden');
                        item.classList.remove('edu-filter-enter');
                    }
                });
            });
        });
    })();

    // ──────────────────────────────────────────────
    // 12. Recruiter Mode Toggle
    // ──────────────────────────────────────────────
    (function initRecruiterMode() {
        const btn = document.getElementById('recruiterModeBtn');
        const overlay = document.getElementById('recruiterOverlay');
        const closeBtn = document.getElementById('recruiterClose');
        if (!btn || !overlay) return;

        function openRecruiter() {
            overlay.removeAttribute('hidden');
            document.body.style.overflow = 'hidden';
            requestAnimationFrame(() => overlay.style.opacity = '1');
        }
        function closeRecruiter() {
            overlay.setAttribute('hidden', '');
            document.body.style.overflow = '';
        }

        btn.addEventListener('click', openRecruiter);
        if (closeBtn) closeBtn.addEventListener('click', closeRecruiter);
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) closeRecruiter();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !overlay.hasAttribute('hidden')) closeRecruiter();
        });
    })();

    // ──────────────────────────────────────────────
    // 13. Project Modal (Case Studies)
    // ──────────────────────────────────────────────
    const projectData = {
        ai: {
            category: 'Python / FastAPI / OpenAI',
            title: 'AI Portfolio Assistant',
            liveLink: '#',
            codeLink: 'https://github.com/Milan07xt',
            desc: 'A professional AI assistant built with FastAPI and OpenAI that understands the full portfolio context and answers visitor questions dynamically in real time.',
            features: [
                'FastAPI backend with OpenAI API integration',
                'Context-aware responses about skills and projects',
                'Real-time streaming responses via Server-Sent Events',
                'Floating widget UI with smooth animation',
                'Session memory for conversation continuity',
            ],
            architecture: 'Python FastAPI REST endpoint receives user queries, injects portfolio context into a system prompt, and streams OpenAI GPT responses back to the browser widget.',
            tags: ['Python', 'FastAPI', 'OpenAI', 'JavaScript', 'Node.js'],
        },
        face: {
            category: 'Python / Django / OpenCV',
            title: 'Face Recognition Attendance System',
            liveLink: 'https://face-detection-attendance-woad.vercel.app/home/',
            codeLink: 'https://github.com/Milan07xt/SEM-06',
            desc: 'Real-time face recognition attendance tracking system. Uses OpenCV for face detection and Django REST Framework for backend API and attendance log management.',
            features: [
                'Real-time face detection with OpenCV and dlib',
                'Django REST Framework API for attendance records',
                'SQLite3 database for storing employee/student data',
                'Admin dashboard for report generation',
                'Attendance export to CSV',
            ],
            architecture: 'OpenCV captures video frames, dlib extracts facial embeddings, Python compares against known faces, Django REST API records attendance to SQLite3.',
            tags: ['Python', 'Django', 'OpenCV', 'REST API', 'SQLite3', 'dlib'],
        },
        gym: {
            category: 'Python / Django / SQLite',
            title: 'Gym Management System',
            liveLink: 'https://django-gym-management-system-websit-one.vercel.app/',
            codeLink: 'https://github.com/Milan07xt/Django-Gym-Management-System-Website',
            desc: 'Comprehensive Django-based gym management application for handling memberships, subscription plans, and payment tracking with a complete admin dashboard.',
            features: [
                'Member registration and profile management',
                'Subscription plan management with expiry tracking',
                'Payment recording and history dashboard',
                'Django Admin extended for gym operations',
                'Responsive frontend with Bootstrap',
            ],
            architecture: 'Django MVC architecture with SQLite3 database. Django ORM for all database operations, Django Admin for management interface, template-based views for public pages.',
            tags: ['Python', 'Django', 'SQLite3', 'HTML5', 'CSS3', 'Bootstrap'],
        },
        hotel: {
            category: 'HTML5 / CSS3 / JavaScript',
            title: 'Hotel Management Website',
            liveLink: 'https://hotel-website-project-kappa.vercel.app/index.html',
            codeLink: 'https://github.com/Milan07xt/Hotel-Website-Project',
            desc: 'Responsive hotel booking website with a modern UI design, interactive room gallery, booking flow, and fully optimized mobile experience.',
            features: [
                'Responsive design with CSS Grid and Flexbox',
                'Interactive room gallery with image carousel',
                'Smooth scroll and section animations',
                'Contact/booking form with validation',
                'Mobile-first approach and touch optimization',
            ],
            architecture: 'Pure HTML5, CSS3 and vanilla JavaScript. No framework dependencies. Deployed on Vercel with static site hosting.',
            tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design', 'Vercel'],
        },
        salon: {
            category: 'HTML5 / CSS3 / JavaScript',
            title: 'VIP Beauty Salon Rajkot',
            liveLink: 'https://vip-beauty-salon-rajkot.vercel.app/',
            codeLink: '',
            desc: 'A modern, responsive website for VIP Beauty Salon in Rajkot that presents salon services, pricing, business information, and customer contact options in a polished user experience.',
            features: [
                'Responsive salon and service showcase',
                'Service and pricing presentation',
                'About and contact business sections',
                'Clean navigation and mobile-friendly layout',
                'Fast static deployment on Vercel',
            ],
            architecture: 'Frontend website built with HTML5, CSS3 and vanilla JavaScript. Designed as a responsive static experience and deployed on Vercel.',
            tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design', 'Vercel', 'Salon Website'],
        },
    };

    (function initProjectModal() {
        const modal = document.getElementById('projectModal');
        const closeBtn = document.getElementById('modalCloseBtn');
        const modalCat = document.getElementById('modalCategory');
        const modalTitle = document.getElementById('modalTitle');
        const modalLive = document.getElementById('modalLiveLink');
        const modalCode = document.getElementById('modalCodeLink');
        const modalDesc = document.getElementById('modalDesc');
        const modalFeat = document.getElementById('modalFeatures');
        const modalArch = document.getElementById('modalArchitecture');
        const modalTags = document.getElementById('modalTags');
        if (!modal) return;

        function openModal(key) {
            const data = projectData[key];
            if (!data) return;
            if (modalCat) modalCat.textContent = data.category;
            if (modalTitle) modalTitle.textContent = data.title;
            if (modalLive) {
                modalLive.href = data.liveLink || '#';
                modalLive.style.display = (data.liveLink && data.liveLink !== '#') ? '' : 'none';
            }
            if (modalCode) {
                modalCode.href = data.codeLink || '#';
                modalCode.style.display = data.codeLink ? '' : 'none';
            }
            if (modalDesc) modalDesc.textContent = data.desc;
            if (modalArch) modalArch.textContent = data.architecture;
            if (modalFeat) {
                modalFeat.replaceChildren(...data.features.map(f => {
                    const li = document.createElement('li');
                    li.textContent = f;
                    return li;
                }));
            }
            if (modalTags) {
                modalTags.replaceChildren(...data.tags.map(t => {
                    const span = document.createElement('span');
                    span.className = 'ptag';
                    span.textContent = t;
                    return span;
                }));
            }
            modal.classList.add('open');
            document.body.style.overflow = 'hidden';
        }
        function closeModal() {
            modal.classList.remove('open');
            document.body.style.overflow = '';
        }

        if (closeBtn) closeBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
        });

        // Expose for onclick attributes
        window.openAICaseStudy = () => openModal('ai');
        window.openFaceCaseStudy = () => openModal('face');
        window.openGymCaseStudy = () => openModal('gym');
        window.openHotelCaseStudy = () => openModal('hotel');
        window.openSalonCaseStudy = () => openModal('salon');
    })();

    // ──────────────────────────────────────────────
    // 14. Contact Form Submission
    // ──────────────────────────────────────────────
    (function initContactForm() {
        const form = document.getElementById('contactForm');
        const status = document.getElementById('formStatus');
        const submitBtn = document.getElementById('contactSubmitBtn');
        const successModal = document.getElementById('contactSuccessModal');
        const successClose = document.getElementById('successCloseBtn');
        const purposeSelect = document.getElementById('contact-purpose');
        const purposePills = document.querySelectorAll('#purposePills .purpose-pill');
        const subjectField = document.getElementById('contact-subject');
        const customDropdown = document.getElementById('customPurposeDropdown');
        const customTrigger = document.getElementById('customPurposeTrigger');
        const customMenu = document.getElementById('customPurposeMenu');
        const purposeOptions = customMenu ? Array.from(customMenu.querySelectorAll('.purpose-option')) : [];
        if (!form) return;

        const subjectPlaceholderMap = {
            'Hiring / Job Opportunity': 'e.g. Python / Django Developer role opportunity',
            'Freelance / Project Inquiry': 'e.g. Website or custom web app project scope',
            'Backend / API Development': 'e.g. Django / FastAPI REST API requirement',
            'AI / ML & Automation': 'e.g. AI assistant, RAG, or automation workflow',
            'Collaboration / Networking': 'e.g. Open-source or tech collaboration',
            'General Inquiry': 'e.g. Question or feedback'
        };

        const purposeMetaMap = {
            'Hiring / Job Opportunity': { icon: 'fa-solid fa-briefcase', color: '#4f46e5', label: 'Hiring / Job Opportunity' },
            'Freelance / Project Inquiry': { icon: 'fa-solid fa-laptop-code', color: '#0284c7', label: 'Freelance / Project Inquiry' },
            'Backend / API Development': { icon: 'fa-solid fa-server', color: '#059669', label: 'Backend / Django / API Development' },
            'AI / ML & Automation': { icon: 'fa-solid fa-robot', color: '#7c3aed', label: 'AI / ML & Automation Solution' },
            'Collaboration / Networking': { icon: 'fa-solid fa-handshake', color: '#e11d48', label: 'Collaboration / Networking' },
            'General Inquiry': { icon: 'fa-solid fa-comment-dots', color: '#d97706', label: 'General Inquiry / Feedback' }
        };

        function closeCustomPurposeMenu() {
            if (!customDropdown || !customMenu || !customTrigger) return;
            customMenu.hidden = true;
            customDropdown.classList.remove('is-open');
            customTrigger.setAttribute('aria-expanded', 'false');
        }

        function syncPurposePills(value) {
            purposePills.forEach(pill => {
                pill.classList.toggle('active', pill.dataset.purpose === value);
            });
            if (subjectField && subjectPlaceholderMap[value]) {
                subjectField.placeholder = subjectPlaceholderMap[value];
            }
            if (customTrigger) {
                const iconBox = customTrigger.querySelector('.cpt-icon');
                const labelEl = customTrigger.querySelector('.cpt-label');
                const meta = purposeMetaMap[value];
                if (meta && iconBox && labelEl) {
                    iconBox.innerHTML = `<i class="${meta.icon}"></i>`;
                    iconBox.style.background = `color-mix(in srgb, ${meta.color} 14%, #ffffff)`;
                    iconBox.style.color = meta.color;
                    labelEl.textContent = meta.label;
                    labelEl.classList.remove('is-placeholder');
                } else if (iconBox && labelEl) {
                    iconBox.innerHTML = '<i class="fa-solid fa-sparkles"></i>';
                    iconBox.style.background = '#eff6ff';
                    iconBox.style.color = '#2563eb';
                    labelEl.textContent = 'Select why you are reaching out...';
                    labelEl.classList.add('is-placeholder');
                }
            }
            purposeOptions.forEach(opt => {
                const selected = opt.dataset.value === value;
                opt.classList.toggle('is-selected', selected);
                opt.setAttribute('aria-selected', selected ? 'true' : 'false');
            });
        }

        if (customTrigger && customMenu && customDropdown) {
            customTrigger.addEventListener('click', (e) => {
                e.stopPropagation();
                const willOpen = customMenu.hidden;
                customMenu.hidden = !willOpen;
                customDropdown.classList.toggle('is-open', willOpen);
                customTrigger.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
            });

            purposeOptions.forEach(opt => {
                opt.addEventListener('click', () => {
                    const val = opt.dataset.value || '';
                    if (purposeSelect) purposeSelect.value = val;
                    syncPurposePills(val);
                    if (subjectField && !subjectField.value.trim()) {
                        subjectField.value = val;
                    }
                    closeCustomPurposeMenu();
                });
            });

            document.addEventListener('click', (e) => {
                if (!customDropdown.contains(e.target)) closeCustomPurposeMenu();
            });

            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') closeCustomPurposeMenu();
            });
        }

        purposePills.forEach(pill => {
            pill.addEventListener('click', () => {
                if (!purposeSelect) return;
                purposeSelect.value = pill.dataset.purpose || '';
                syncPurposePills(purposeSelect.value);
                if (subjectField && !subjectField.value.trim()) {
                    subjectField.value = purposeSelect.value;
                }
                closeCustomPurposeMenu();
            });
        });

        if (purposeSelect) {
            purposeSelect.addEventListener('change', () => {
                syncPurposePills(purposeSelect.value);
            });
        }

        form.addEventListener('submit', async (e) => {
            e.preventDefault();

            const nameInput = form.querySelector('[name="name"]');
            const emailInput = form.querySelector('[name="email"]');
            const numberInput = form.querySelector('[name="number"]');
            const purposeInput = form.querySelector('[name="purpose"]');
            const subjectInput = form.querySelector('[name="subject"]');
            const messageInput = form.querySelector('[name="message"]');

            const name = (nameInput?.value || '').trim();
            const email = (emailInput?.value || '').trim();
            const number = (numberInput?.value || '').trim();
            const purpose = (purposeInput?.value || '').trim();
            const subject = (subjectInput?.value || '').trim();
            const message = (messageInput?.value || '').trim();

            if (!name) {
                if (status) {
                    status.textContent = '✗ Please enter your name.';
                    status.className = 'form-status error';
                }
                nameInput?.focus();
                return;
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!email || !emailRegex.test(email)) {
                if (status) {
                    status.textContent = '✗ Please enter a valid email address.';
                    status.className = 'form-status error';
                }
                emailInput?.focus();
                return;
            }

            if (purposeInput && !purpose) {
                if (status) {
                    status.textContent = '✗ Please select your purpose of contact.';
                    status.className = 'form-status error';
                }
                purposeInput.focus();
                return;
            }

            if (!message) {
                if (status) {
                    status.textContent = '✗ Please enter your message.';
                    status.className = 'form-status error';
                }
                messageInput?.focus();
                return;
            }

            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';
            }
            if (status) {
                status.textContent = 'Sending message...';
                status.className = 'form-status';
            }

            const data = {
                name,
                email,
                number,
                purpose: purpose || 'General Inquiry',
                subject: subject || purpose || 'Portfolio Contact Inquiry',
                message,
                device: navigator.userAgent,
            };

            const targetEmail = (window.__PORTFOLIO_CONTENT__ && window.__PORTFOLIO_CONTENT__.profile && window.__PORTFOLIO_CONTENT__.profile.email)
                ? window.__PORTFOLIO_CONTENT__.profile.email.trim()
                : 'rathodmilan216@gmail.com';
            const mailSubject = `[Portfolio — ${data.purpose}] ${data.subject} — ${data.name}`;
            const mailBody = [
                'Hello Milan,',
                '',
                'You have a new message from your Portfolio Website:',
                '',
                `Name: ${data.name}`,
                `Email: ${data.email}`,
                `Phone: ${data.number || 'Not provided'}`,
                `Purpose: ${data.purpose}`,
                `Subject: ${data.subject}`,
                '',
                'Message:',
                `${data.message}`
            ].join('\n');
            const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(targetEmail)}&su=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`;

            let delivered = false;
            let emailDelivered = false;
            let formSubmitNotice = '';
            const isLocal = ['localhost', '127.0.0.1', '0.0.0.0'].includes(window.location.hostname);

            // 1. Direct FormSubmit Email Service (AJAX first, then working standard POST fallback)
            let formSubmitAjaxDelivered = false;
            let formSubmitIframeSubmitted = false;
            try {
                const emailPromise = fetch(`https://formsubmit.co/ajax/${encodeURIComponent(targetEmail)}`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify({
                        name: data.name,
                        email: data.email,
                        phone: data.number || 'Not provided',
                        purpose: data.purpose,
                        subject: data.subject,
                        message: data.message,
                        _replyto: data.email,
                        _subject: mailSubject,
                        _template: 'table',
                        _captcha: 'false'
                    })
                });

                const timeoutPromise = new Promise((_, reject) => setTimeout(() => reject(new Error('Timeout')), 8000));
                const emailRes = await Promise.race([emailPromise, timeoutPromise]);
                if (emailRes) {
                    const emailJson = await emailRes.json().catch(() => null);
                    if (emailRes.ok && emailJson && (emailJson.success === true || emailJson.success === 'true')) {
                        delivered = true;
                        emailDelivered = true;
                        formSubmitAjaxDelivered = true;
                    } else if (emailJson && emailJson.message) {
                        formSubmitNotice = String(emailJson.message);
                        console.warn('FormSubmit AJAX fallback needed:', formSubmitNotice);
                    }
                }
            } catch (emailErr) {
                console.warn('FormSubmit email service notice:', emailErr);
            }

            // Always run standard FormSubmit POST via hidden iframe whenever /ajax/ did not confirm success
            if (!formSubmitAjaxDelivered) {
                try {
                    let hiddenFrame = document.getElementById('formsubmitHiddenFrame');
                    if (!hiddenFrame) {
                        hiddenFrame = document.createElement('iframe');
                        hiddenFrame.id = 'formsubmitHiddenFrame';
                        hiddenFrame.name = 'formsubmitHiddenFrame';
                        hiddenFrame.style.display = 'none';
                        document.body.appendChild(hiddenFrame);
                    }
                    const tempForm = document.createElement('form');
                    tempForm.method = 'POST';
                    tempForm.action = `https://formsubmit.co/${encodeURIComponent(targetEmail)}`;
                    tempForm.target = 'formsubmitHiddenFrame';
                    tempForm.style.display = 'none';
                    const fields = {
                        name: data.name,
                        email: data.email,
                        phone: data.number || 'Not provided',
                        purpose: data.purpose,
                        subject: data.subject,
                        message: data.message,
                        _replyto: data.email,
                        _subject: mailSubject,
                        _url: isLocal ? 'https://milan-portfolio-website.vercel.app/' : window.location.href,
                        _template: 'table',
                        _captcha: 'false'
                    };
                    Object.keys(fields).forEach(k => {
                        const input = document.createElement('input');
                        input.type = 'hidden';
                        input.name = k;
                        input.value = fields[k];
                        tempForm.appendChild(input);
                    });
                    document.body.appendChild(tempForm);
                    tempForm.submit();
                    setTimeout(() => tempForm.remove(), 2000);
                    delivered = true;
                    formSubmitIframeSubmitted = true;
                } catch (iframeErr) {
                    console.warn('FormSubmit iframe fallback notice:', iframeErr);
                }
            }

            // 2. Backup Delivery & Database Recording + Server SMTP/Resend
            const candidateUrls = isLocal
                ? [
                    window.location.origin + '/submit-contact',
                    'http://localhost:3000/submit-contact',
                    'http://localhost:8000/submit-contact'
                ]
                : [
                    '/api/contact',
                    '/submit-contact'
                ];

            for (const url of candidateUrls) {
                try {
                    const res = await fetch(url, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(data),
                    });
                    if (res.ok) {
                        delivered = true;
                        const resJson = await res.json().catch(() => null);
                        if (resJson && resJson.emailSent) {
                            emailDelivered = true;
                        }
                        break;
                    }
                } catch (bErr) {
                    // Try next endpoint candidate
                }
            }

            const gmailBtn = document.getElementById('successGmailBtn');
            if (gmailBtn) gmailBtn.href = gmailComposeUrl;

            const waBtn = document.getElementById('successWhatsappBtn');
            if (waBtn) {
                const waText = encodeURIComponent(
                    `*New Message from Portfolio Website*\n\n` +
                    `👤 *Name:* ${data.name}\n` +
                    `📧 *Email:* ${data.email}\n` +
                    `📞 *Phone:* ${data.number || 'Not provided'}\n` +
                    `🎯 *Purpose:* ${data.purpose}\n` +
                    `📌 *Subject:* ${data.subject}\n` +
                    `💬 *Message:* ${data.message}`
                );
                waBtn.href = `https://wa.me/919327599254?text=${waText}`;
            }

            if (delivered && window.__CALLMEBOT_APIKEY__) {
                const callmebotMsg = encodeURIComponent(
                    `Portfolio Contact (${data.purpose}) from ${data.name} (${data.email}): ${data.message.substring(0, 100)}`
                );
                fetch(`https://api.callmebot.com/whatsapp.php?phone=919327599254&text=${callmebotMsg}&apikey=${window.__CALLMEBOT_APIKEY__}`, { mode: 'no-cors' }).catch(() => {});
            }

            const modalTitle = document.getElementById('successModalTitle');
            const modalDesc = document.getElementById('successModalDesc');
            const modalTargetEmail = document.getElementById('successTargetEmail');
            if (modalTargetEmail) modalTargetEmail.textContent = targetEmail;

            if (delivered) {
                if (emailDelivered) {
                    if (modalTitle) modalTitle.textContent = `Message Sent Successfully!`;
                    if (modalDesc) modalDesc.textContent = `Thank you for reaching out! Your message has been delivered to Milan Rathod's inbox. Feel free to continue directly via Gmail or WhatsApp below.`;
                } else if (formSubmitIframeSubmitted) {
                    if (modalTitle) modalTitle.textContent = `Message Sent to Milan!`;
                    if (modalDesc) modalDesc.textContent = `Thank you for getting in touch! Your message has been received and forwarded to ${targetEmail}. Need a quick reply? Reach out directly via Gmail or WhatsApp below.`;
                } else if (formSubmitNotice) {
                    if (modalTitle) modalTitle.textContent = `Message Received!`;
                    if (modalDesc) modalDesc.textContent = `Thank you for reaching out! Your message has been saved for Milan Rathod (${targetEmail}). You can also connect directly via Gmail or WhatsApp below.`;
                } else {
                    if (modalTitle) modalTitle.textContent = `Message Saved!`;
                    if (modalDesc) modalDesc.textContent = `Your message has been recorded for Milan Rathod (${targetEmail}). Use Gmail or WhatsApp below for an instant response.`;
                }

                form.reset();
                syncPurposePills('');
                if (successModal) {
                    successModal.classList.add('open');
                    document.body.style.overflow = 'hidden';
                } else if (status) {
                    status.textContent = `✓ Message sent to ${targetEmail}!`;
                    status.className = 'form-status success';
                }
            } else {
                if (modalTitle) modalTitle.textContent = `Could Not Auto-Send`;
                if (modalDesc) modalDesc.textContent = formSubmitNotice
                    ? `FormSubmit reported: ${formSubmitNotice}`
                    : `Unable to reach FormSubmit right now. Please try again or email ${targetEmail} directly.`;
                if (status) {
                    status.textContent = formSubmitNotice
                        ? `✗ ${formSubmitNotice}`
                        : `✗ Failed to send via FormSubmit. Please try again or email ${targetEmail}.`;
                    status.className = 'form-status error';
                }
            }

            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Message';
            }
        });

        // Close success modal
        if (successClose && successModal) {
            successClose.addEventListener('click', () => {
                successModal.classList.remove('open');
                document.body.style.overflow = '';
            });
        }
        if (successModal) {
            successModal.addEventListener('click', (e) => {
                if (e.target === successModal) {
                    successModal.classList.remove('open');
                    document.body.style.overflow = '';
                }
            });
        }
    })();

    // ──────────────────────────────────────────────
    // 15. Skills Galaxy Pause on hover
    // ──────────────────────────────────────────────
    (function initGalaxy() {
        const galaxy = document.getElementById('skillsGalaxy');
        const nodes = galaxy ? galaxy.querySelectorAll('.skill-node') : [];

        nodes.forEach(node => {
            node.addEventListener('mouseenter', () => {
                node.style.animationPlayState = 'paused';
            });
            node.addEventListener('mouseleave', () => {
                node.style.animationPlayState = 'running';
            });
        });
    })();

    // ──────────────────────────────────────────────
    // 16. GitHub Contribution Calendar (preserved)
    // ──────────────────────────────────────────────
    (function initContribGraph() {
        const grid = document.getElementById('contrib-grid');
        const months = document.getElementById('contrib-months');
        if (!grid) return;

        const today = new Date();
        const days = 371;
        const start = new Date(today);
        start.setDate(start.getDate() - days);

        const activityData = {
            '2025-09-12': 2, '2025-09-13': 3, '2025-09-20': 1,
            '2025-10-05': 4, '2025-10-06': 2, '2025-10-15': 3,
            '2025-10-22': 1, '2025-11-03': 5, '2025-11-04': 3,
            '2025-11-10': 2, '2025-11-17': 4, '2025-11-24': 1,
            '2025-12-01': 3, '2025-12-08': 2, '2025-12-15': 4,
            '2025-12-22': 1, '2025-12-29': 2, '2026-01-05': 3,
            '2026-01-12': 5, '2026-01-19': 2, '2026-01-26': 4,
            '2026-02-02': 3, '2026-02-09': 2, '2026-02-16': 5,
            '2026-02-23': 1, '2026-03-02': 4, '2026-03-09': 3,
            '2026-03-16': 2, '2026-03-23': 5, '2026-04-06': 3,
            '2026-04-13': 4, '2026-04-20': 2, '2026-04-27': 3,
            '2026-05-04': 5, '2026-05-11': 2, '2026-05-18': 4,
            '2026-05-25': 3, '2026-06-01': 5, '2026-06-08': 2,
            '2026-06-15': 4, '2026-06-22': 3, '2026-06-29': 2,
            '2026-07-06': 5, '2026-07-13': 4, '2026-07-20': 3,
            '2026-07-27': 2, '2026-08-03': 5, '2026-08-10': 4,
            '2026-08-17': 3, '2026-08-24': 5, '2026-08-31': 4,
            '2026-09-01': 3, '2026-09-02': 2,
        };

        function fmt(d) {
            return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
        }

        function getLevel(count) {
            if (!count) return 0;
            if (count <= 1) return 1;
            if (count <= 2) return 2;
            if (count <= 4) return 3;
            return 4;
        }

        const weekStart = new Date(start);
        weekStart.setDate(start.getDate() - start.getDay());

        for (let d = new Date(weekStart); d <= today; d.setDate(d.getDate() + 1)) {
            const dateStr = fmt(d);
            const count = activityData[dateStr] || 0;
            const level = getLevel(count);
            const cell = document.createElement('div');
            cell.className = `contrib-cell level-${level}`;
            cell.title = `${dateStr}: ${count} contribution${count !== 1 ? 's' : ''}`;
            grid.appendChild(cell);
        }

        // Month labels
        if (months) {
            const labels = ['Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'];
            labels.forEach(m => {
                const span = document.createElement('span');
                span.textContent = m;
                months.appendChild(span);
            });
        }
    })();

    // ──────────────────────────────────────────────
    // 17. Smooth scroll for anchor links
    // ──────────────────────────────────────────────
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (!href || href === '#') return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // ──────────────────────────────────────────────
    // 18. Education Timeline Animations
    // ──────────────────────────────────────────────
    observeAnimateOnce(document.querySelectorAll('.cgpa-ring-fill, .sem-fill, .timeline-line'), 0.2);

    // ──────────────────────────────────────────────
    // 19. Prefers Reduced Motion guard
    // ──────────────────────────────────────────────
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        document.querySelectorAll('.reveal-up, .reveal-fade').forEach(el => el.classList.add('revealed'));
    }

})();

// ──────────────────────────────────────────────────
// CSS for contribution calendar (injected)
// ──────────────────────────────────────────────────
(function injectContribStyles() {
    const style = document.createElement('style');
    style.textContent = `
 .github-contribution-wrapper { display: none; }
 .contrib-cell {
 width: 11px; height: 11px;
 border-radius: 2px;
 background: #EBEDF0;
 display: inline-block;
 margin: 1px;
 cursor: pointer;
 transition: transform 0.15s;
 }
 .contrib-cell:hover { transform: scale(1.3); }
 .contrib-cell.level-1 { background: #9BE9A8; }
 .contrib-cell.level-2 { background: #40C463; }
 .contrib-cell.level-3 { background: #30A14E; }
 .contrib-cell.level-4 { background: #216E39; }
 #contrib-grid {
 display: grid;
 grid-template-rows: repeat(7, 13px);
 grid-auto-flow: column;
 gap: 2px;
 }
 `;
    document.head.appendChild(style);
})();
