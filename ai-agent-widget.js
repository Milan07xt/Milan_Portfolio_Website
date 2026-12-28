function initAIAgent() {
    if (document.getElementById('ai-agent-widget')) return;

    // Inject Widget HTML
    const widgetHTML = `
        <div id="ai-agent-widget" class="premium-design">
            <!-- Floating Launcher -->
            <div class="ai-launcher-wrapper">
                <div class="launcher-tooltip">Ask me anything</div>
                <button id="ai-agent-btn" class="ai-launcher" aria-label="Open AI Assistant">
                    <div class="launcher-glow"></div>
                    <div class="launcher-avatar">
                        <i class="fa-solid fa-robot"></i>
                        <div class="online-dot"></div>
                    </div>
                    <div class="launcher-badge">Milan AI</div>
                </button>
            </div>
            
            <!-- Main Chat Window -->
            <div id="ai-chat-window" class="ai-window">
                <!-- Sidebar -->
                <div class="ai-sidebar">
                    <button class="sidebar-item" data-query="About Milan"><i class="fa-solid fa-user"></i> About Milan</button>
                    <button class="sidebar-item" data-query="Skills"><i class="fa-solid fa-code"></i> Skills</button>
                    <button class="sidebar-item" data-query="AI Journey"><i class="fa-solid fa-brain"></i> AI Journey</button>
                    <button class="sidebar-item" data-query="Data Analytics"><i class="fa-solid fa-chart-simple"></i> Data Analytics</button>
                    <button class="sidebar-item" data-query="Projects"><i class="fa-solid fa-rocket"></i> Projects</button>
                    <button class="sidebar-item" data-query="Certificates"><i class="fa-solid fa-trophy"></i> Certificates</button>
                    <button class="sidebar-item" data-query="Education"><i class="fa-solid fa-graduation-cap"></i> Education</button>
                    <button class="sidebar-item" data-query="Resume"><i class="fa-solid fa-file-lines"></i> Resume</button>
                    <button class="sidebar-item" data-query="Career Goals"><i class="fa-solid fa-bullseye"></i> Career Goals</button>
                    <button class="sidebar-item" data-query="Gujarat"><i class="fa-solid fa-location-dot"></i> Gujarat</button>
                    
                    <div class="sidebar-footer">
                        <div class="sidebar-ask-anything" id="sidebar-ask-anything" role="button" tabindex="0" aria-label="Contact Admin and Support">
                            <i class="fa-solid fa-wand-magic-sparkles"></i>
                            <div class="ask-text">
                                <strong>Ask anything</strong>
                                <span>I'm here to help!</span>
                            </div>
                            <i class="fa-solid fa-chevron-right arrow"></i>
                        </div>
                    </div>
                </div>

                <!-- Main Chat Area -->
                <div class="ai-main">
                    <!-- Header -->
                    <div class="ai-header">
                        <div class="header-info">
                            <div class="header-avatar">
                                <i class="fa-solid fa-robot"></i>
                                <div class="online-dot"></div>
                            </div>
                            <div class="header-text">
                                <h3>Milan AI <i class="fa-solid fa-wand-magic-sparkles"></i></h3>
                                <span>Portfolio Intelligence Agent</span>
                                <div class="status"><span class="dot"></span> Online</div>
                            </div>
                        </div>
                        <div class="header-actions">
                            <button type="button" id="chat-share" title="Share portfolio" aria-label="Share portfolio"><i class="fa-solid fa-share-nodes"></i><span>Share</span></button>
                            <button type="button" id="chat-clear" title="Clear chat" aria-label="Clear chat"><i class="fa-solid fa-trash-can"></i><span>Clear</span></button>
                            <button id="chat-minimize" aria-label="Minimize chat" title="Minimize"><i class="fa-solid fa-minus"></i></button>
                            <button id="chat-expand" aria-label="Expand chat" title="Expand"><i class="fa-solid fa-expand"></i></button>
                            <button id="chat-close" aria-label="Close chat" title="Close"><i class="fa-solid fa-xmark"></i></button>
                        </div>
                    </div>

                    <!-- Chat Body -->
                    <div class="chat-body" id="chat-body">
                        <!-- Welcome Card -->
                        <div class="welcome-card">
                            <h4>👋 Hi! I'm Milan's AI Portfolio Assistant.</h4>
                            <p>Ask me anything about Milan's skills, projects, AI journey, data analytics experience, education, certificates, resume, GitHub, LinkedIn, Instagram, or career interests.</p>
                            <div class="welcome-bg-graphic"></div>
                        </div>
                        <div class="time-stamp">Just now</div>
                    </div>

                    <!-- Quick Actions Row -->
                    <div class="quick-actions-row">
                        <button class="quick-action-btn" data-query="About Milan">👤 About Milan</button>
                        <button class="quick-action-btn" data-query="Skills">💻 Skills</button>
                        <button class="quick-action-btn" data-query="Data Analytics">📊 Data Analytics</button>
                        <button class="quick-action-btn" data-query="Show Projects">🚀 Show Projects</button>
                        <button class="quick-action-btn" data-query="Resume">📄 Resume</button>
                        <button class="quick-action-btn" data-query="Certificates">🏆 Certificates</button>
                        <button class="quick-action-btn" data-query="Gujarat Opportunities">📍 Gujarat Opportunities</button>
                        <button class="quick-action-btn" data-action="admin-contact">📞 Contact Admin</button>
                    </div>

                    <!-- Footer Input Area -->
                    <div class="ai-footer">
                        <div id="chat-attachment-preview" class="chat-attachment-preview" hidden></div>
                        <input type="file" id="chat-file-input" hidden accept=".txt,.md,.json,.csv,.pdf,.doc,.docx,.py,.js,.html,.css,image/*">
                        <div class="input-container">
                            <input type="text" id="chat-input" placeholder="Ask Milan AI anything..." autocomplete="off">
                            <div class="input-actions-left">
                                <button type="button" id="btn-attach" class="icon-btn" aria-label="Attachment" title="Attach file"><i class="fa-solid fa-paperclip"></i></button>
                                <button type="button" id="btn-mic" class="icon-btn" aria-label="Microphone" title="Voice input"><i class="fa-solid fa-microphone"></i></button>
                                <button type="button" id="btn-magic" class="icon-btn" aria-label="Magic" title="Suggest prompt"><i class="fa-solid fa-wand-magic-sparkles"></i></button>
                            </div>
                            <button id="chat-send" class="send-btn" aria-label="Send"><i class="fa-solid fa-paper-plane"></i></button>
                        </div>
                    </div>
                </div>
                <!-- Please Contact Admin Popup Menu -->
                <div id="ai-admin-contact-popup" class="ai-admin-popup-backdrop" hidden aria-modal="true" role="dialog" aria-labelledby="aiAdminPopupTitle">
                    <div class="ai-admin-popup-card" role="document">
                        <div class="ai-admin-popup-header">
                            <div class="ai-admin-popup-badge">
                                <i class="fa-solid fa-user-shield"></i>
                            </div>
                            <div class="ai-admin-popup-title-wrap">
                                <h4 id="aiAdminPopupTitle">Please Contact Admin</h4>
                                <p>Direct contact details &amp; quick support — I'm here to help!</p>
                            </div>
                            <button type="button" id="ai-admin-popup-close" class="ai-admin-popup-close" aria-label="Close admin contact menu">
                                <i class="fa-solid fa-xmark"></i>
                            </button>
                        </div>
                        <div id="ai-admin-popup-body" class="ai-admin-popup-body"></div>
                    </div>
                </div>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', widgetHTML);

    // Elements
    const btn = document.getElementById('ai-agent-btn');
    const chatWindow = document.getElementById('ai-chat-window');
    const chatShare = document.getElementById('chat-share');
    const chatClear = document.getElementById('chat-clear');
    const chatClose = document.getElementById('chat-close');
    const chatMinimize = document.getElementById('chat-minimize');
    const chatExpand = document.getElementById('chat-expand');
    const chatInput = document.getElementById('chat-input');
    const chatSend = document.getElementById('chat-send');
    const chatBody = document.getElementById('chat-body');
    const quickActions = document.querySelectorAll('.quick-action-btn');
    const sidebarItems = document.querySelectorAll('.sidebar-item');
    const askAnythingBtn = document.querySelector('.sidebar-ask-anything');
    const adminPopupBackdrop = document.getElementById('ai-admin-contact-popup');
    const adminPopupBody = document.getElementById('ai-admin-popup-body');
    const adminPopupClose = document.getElementById('ai-admin-popup-close');

    // API URL
    const API_URL = window.__MILAN_AI_API_URL__ || '/api/chat';

    // Show launcher tooltip after a delay
    setTimeout(() => {
        if (!chatWindow.classList.contains('open')) {
            document.querySelector('.launcher-tooltip').classList.add('show');
            setTimeout(() => {
                document.querySelector('.launcher-tooltip').classList.remove('show');
            }, 6000);
        }
    }, 2000);

    // Toggle Chat
    btn.addEventListener('click', () => {
        chatWindow.classList.toggle('open');
        document.querySelector('.launcher-tooltip').classList.remove('show');
        if (chatWindow.classList.contains('open')) {
            chatInput.focus();
        }
    });

    const navAiBtn = document.getElementById('nav-ai-btn');
    if (navAiBtn) {
        navAiBtn.addEventListener('click', (e) => {
            e.preventDefault();
            chatWindow.classList.add('open');
            document.querySelector('.launcher-tooltip').classList.remove('show');
            chatInput.focus();
        });
    }

    chatClose.addEventListener('click', () => {
        chatWindow.classList.remove('open');
    });
    
    chatMinimize.addEventListener('click', () => {
        chatWindow.classList.remove('open');
    });

    document.addEventListener('click', (event) => {
        if (!event.target.closest('.msg-share-wrap')) {
            document.querySelectorAll('.msg-share-menu').forEach(menu => {
                menu.hidden = true;
            });
            document.querySelectorAll('.action-share.is-active').forEach(btn => {
                btn.classList.remove('is-active');
            });
        }
    });

    const copyTextSafe = async (str) => {
        try {
            if (navigator.clipboard && navigator.clipboard.writeText) {
                await navigator.clipboard.writeText(str);
                return true;
            }
        } catch (_) { /* fallback below */ }
        try {
            const ta = document.createElement('textarea');
            ta.value = str;
            ta.setAttribute('readonly', '');
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            const ok = document.execCommand('copy');
            ta.remove();
            return ok;
        } catch (_) {
            return false;
        }
    };

    if (chatShare) {
        chatShare.addEventListener('click', async () => {
            const shareTitle = 'Milan Rathod — Python Developer Portfolio';
            const shareText = "Check out Milan Rathod's Python Developer & AI Portfolio!";
            const shareUrl = window.location.href.split('#')[0];
            if (navigator.share) {
                try {
                    await navigator.share({ title: shareTitle, text: shareText, url: shareUrl });
                    showToast('Thanks for sharing Milan\'s portfolio!');
                    return;
                } catch (err) {
                    if (err && err.name === 'AbortError') return;
                }
            }
            const copied = await copyTextSafe(`${shareText} ${shareUrl}`);
            if (copied) {
                chatShare.innerHTML = '<i class="fa-solid fa-check"></i><span>Copied</span>';
                showToast('Portfolio share link copied to clipboard!');
                setTimeout(() => {
                    chatShare.innerHTML = '<i class="fa-solid fa-share-nodes"></i><span>Share</span>';
                }, 2000);
            } else {
                showToast('Share URL: ' + shareUrl);
            }
        });
    }

    if (chatClear) {
        chatClear.addEventListener('click', () => {
            chatBody.innerHTML = `
                <div class="welcome-card">
                    <h4>👋 Hi! I'm Milan's AI Portfolio Assistant.</h4>
                    <p>Ask me anything about Milan's skills, projects, AI journey, data analytics experience, education, certificates, resume, GitHub, LinkedIn, Instagram, or career interests.</p>
                    <div class="welcome-bg-graphic"></div>
                </div>
                <div class="time-stamp">Just now</div>
            `;
            sidebarItems.forEach(item => item.classList.remove('active'));
            chatInput.value = '';
            clearPendingAttachment();
            showToast('Chat cleared!');
            chatInput.focus();
        });
    }

    chatExpand.addEventListener('click', () => {
        chatWindow.classList.toggle('expanded');
    });

    // Ask Anything -> Show Please Contact Admin Popup Menu with full contact details
    async function openAdminContactPopup() {
        if (!adminPopupBackdrop || !adminPopupBody) return;
        const data = await getLivePortfolioData();
        const p = Object.assign({}, DEFAULT_PORTFOLIO_SNAPSHOT.profile, (data && data.profile) || {});
        const digits = String(p.phone || '+91 9327599254').replace(/\D/g, '');
        const whatsappUrl = digits ? `https://wa.me/${digits}` : '#';
        const githubHandle = p.github ? p.github.replace(/\/+$/, '').split('/').pop() : 'Milan07xt';
        const linkedinHandle = p.linkedin ? p.linkedin.replace(/\/+$/, '').split('/').pop() : 'milan-rathod07';
        const instaHandle = p.instagram ? '@' + (p.instagram.replace(/\/+$/, '').split('/').pop() || 'milan._.07xt') : '@milan._.07xt';

        adminPopupBody.innerHTML = `
            <div class="ai-admin-profile-strip">
                <img src="${safeHref(p.profileImage, 'images/Profile.jpeg')}" alt="${escapeHtml(p.name)}" onerror="this.style.display='none'">
                <div class="ai-admin-profile-info">
                    <div class="ai-admin-name-line">
                        <strong>${escapeHtml(p.name)}</strong>
                        <span class="ai-about-status"><span class="status-dot"></span> Admin · Available</span>
                    </div>
                    <span>${escapeHtml(p.role)} · <i class="fa-solid fa-location-dot"></i> ${escapeHtml(p.location)}</span>
                </div>
            </div>

            <div class="ai-admin-notice">
                <i class="fa-solid fa-circle-info"></i>
                <span>Need assistance, custom inquiries, or direct collaboration? Please contact the portfolio admin using any option below.</span>
            </div>

            <div class="ai-admin-contact-grid">
                <div class="ai-admin-contact-item">
                    <a class="ai-admin-contact-link" href="mailto:${escapeHtml(p.email)}">
                        <span class="ai-admin-c-icon email"><i class="fa-solid fa-envelope"></i></span>
                        <div class="ai-admin-c-text">
                            <small>Email Address</small>
                            <strong>${escapeHtml(p.email)}</strong>
                        </div>
                    </a>
                    <button type="button" class="ai-admin-copy-btn" data-copy="${escapeHtml(p.email)}" title="Copy Email">
                        <i class="fa-regular fa-copy"></i>
                    </button>
                </div>

                <div class="ai-admin-contact-item">
                    <a class="ai-admin-contact-link" href="tel:${escapeHtml(p.phone)}">
                        <span class="ai-admin-c-icon phone"><i class="fa-solid fa-phone"></i></span>
                        <div class="ai-admin-c-text">
                            <small>Phone Number</small>
                            <strong>${escapeHtml(p.phone)}</strong>
                        </div>
                    </a>
                    <button type="button" class="ai-admin-copy-btn" data-copy="${escapeHtml(p.phone)}" title="Copy Phone">
                        <i class="fa-regular fa-copy"></i>
                    </button>
                </div>

                <div class="ai-admin-contact-item">
                    <a class="ai-admin-contact-link" href="${whatsappUrl}" target="_blank" rel="noopener noreferrer">
                        <span class="ai-admin-c-icon whatsapp"><i class="fa-brands fa-whatsapp"></i></span>
                        <div class="ai-admin-c-text">
                            <small>WhatsApp Chat</small>
                            <strong>Message on WhatsApp</strong>
                        </div>
                    </a>
                    <i class="fa-solid fa-arrow-up-right-from-square ai-admin-ext"></i>
                </div>

                <div class="ai-admin-contact-item">
                    <a class="ai-admin-contact-link" href="${safeHref(p.linkedin)}" target="_blank" rel="noopener noreferrer">
                        <span class="ai-admin-c-icon linkedin"><i class="fa-brands fa-linkedin-in"></i></span>
                        <div class="ai-admin-c-text">
                            <small>LinkedIn</small>
                            <strong>${escapeHtml(linkedinHandle)}</strong>
                        </div>
                    </a>
                    <i class="fa-solid fa-arrow-up-right-from-square ai-admin-ext"></i>
                </div>

                <div class="ai-admin-contact-item">
                    <a class="ai-admin-contact-link" href="${safeHref(p.github)}" target="_blank" rel="noopener noreferrer">
                        <span class="ai-admin-c-icon github"><i class="fa-brands fa-github"></i></span>
                        <div class="ai-admin-c-text">
                            <small>GitHub</small>
                            <strong>@${escapeHtml(githubHandle)}</strong>
                        </div>
                    </a>
                    <i class="fa-solid fa-arrow-up-right-from-square ai-admin-ext"></i>
                </div>

                <div class="ai-admin-contact-item">
                    <a class="ai-admin-contact-link" href="${safeHref(p.instagram)}" target="_blank" rel="noopener noreferrer">
                        <span class="ai-admin-c-icon insta"><i class="fa-brands fa-instagram"></i></span>
                        <div class="ai-admin-c-text">
                            <small>Instagram</small>
                            <strong>${escapeHtml(instaHandle)}</strong>
                        </div>
                    </a>
                    <i class="fa-solid fa-arrow-up-right-from-square ai-admin-ext"></i>
                </div>
            </div>

            <div class="ai-admin-popup-actions">
                <a href="#contact" class="ai-about-link primary" id="aiAdminGoContact"><i class="fa-solid fa-paper-plane"></i> Open Contact Form</a>
                <a href="portfolio-editor.html" target="_blank" rel="noopener noreferrer" class="ai-about-link"><i class="fa-solid fa-sliders"></i> Admin Panel</a>
                <button type="button" class="ai-about-link ai-admin-chat-btn" id="aiAdminBackToChat"><i class="fa-regular fa-comments"></i> Ask AI in Chat</button>
            </div>
        `;

        adminPopupBody.querySelectorAll('.ai-admin-copy-btn').forEach(copyEl => {
            copyEl.addEventListener('click', () => {
                const val = copyEl.getAttribute('data-copy');
                if (val && navigator.clipboard) {
                    navigator.clipboard.writeText(val);
                    copyEl.innerHTML = '<i class="fa-solid fa-check"></i>';
                    showToast(`Copied: ${val}`);
                    setTimeout(() => { copyEl.innerHTML = '<i class="fa-regular fa-copy"></i>'; }, 1800);
                }
            });
        });

        const goContactBtn = document.getElementById('aiAdminGoContact');
        if (goContactBtn) {
            goContactBtn.addEventListener('click', (e) => {
                const targetEl = document.querySelector('#contact');
                if (targetEl) {
                    e.preventDefault();
                    closeAdminContactPopup();
                    chatWindow.classList.remove('open');
                    targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        }

        const backToChatBtn = document.getElementById('aiAdminBackToChat');
        if (backToChatBtn) {
            backToChatBtn.addEventListener('click', () => {
                closeAdminContactPopup();
                chatInput.focus();
            });
        }

        adminPopupBackdrop.hidden = false;
        requestAnimationFrame(() => adminPopupBackdrop.classList.add('open'));
    }

    function closeAdminContactPopup() {
        if (!adminPopupBackdrop) return;
        adminPopupBackdrop.classList.remove('open');
        setTimeout(() => {
            if (!adminPopupBackdrop.classList.contains('open')) {
                adminPopupBackdrop.hidden = true;
            }
        }, 200);
    }

    askAnythingBtn.addEventListener('click', openAdminContactPopup);
    askAnythingBtn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openAdminContactPopup();
        }
    });

    if (adminPopupClose) {
        adminPopupClose.addEventListener('click', closeAdminContactPopup);
    }
    if (adminPopupBackdrop) {
        adminPopupBackdrop.addEventListener('click', (e) => {
            if (e.target === adminPopupBackdrop) closeAdminContactPopup();
        });
    }
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && adminPopupBackdrop && !adminPopupBackdrop.hidden) {
            closeAdminContactPopup();
        }
    });



    const DEFAULT_PORTFOLIO_SNAPSHOT = {
        profile: {
            name: 'Milan Rathod',
            role: 'Python Developer',
            headline: 'Python Developer building clean, scalable & intelligent digital solutions.',
            bio: 'I build reliable web applications, automation tools, APIs and software solutions using Python and modern development technologies.',
            aboutBio: "I'm Milan Rathod, a B.Sc. IT graduate pursuing M.Sc. IT at BAOU, Ahmedabad, who has completed a Python Developer Internship at Nityam Webtech. I build reliable backend services with Python, Django, FastAPI, REST APIs, and AI/ML, and am actively seeking roles in Ahmedabad, Rajkot, and across Gujarat.",
            location: 'Ahmedabad, Rajkot & All Gujarat',
            email: 'rathodmilan216@gmail.com',
            phone: '+91 9327599254',
            github: 'https://github.com/Milan07xt',
            linkedin: 'https://linkedin.com/in/milan-rathod07/',
            instagram: 'https://www.instagram.com/milan._.07xt/',
            profileImage: 'images/Profile.jpeg',
            resumeUrl: 'resume/Milankumar_Rathod_Resume.pdf'
        },
        recruiter: {
            role: 'Python Developer · B.Sc. IT · Ahmedabad, Rajkot & All Gujarat',
            summary: 'Specialized in Python backend, Django, and REST APIs. Building production-ready software solutions with clean architecture.',
            coreSkills: 'Python, Django, FastAPI, REST APIs, SQL, SQLite3, Git, OpenCV'
        },
        stats: {
            projects: '6+',
            certificates: '9+',
            technologies: '10+',
            cgpa: '6.35'
        },
        experiences: [
            {
                period: '2026 · Completed',
                type: 'Internship · Completed',
                role: 'Python Developer Intern',
                company: 'Nityam Webtech',
                description: 'Completed Python Developer Internship developing backend services and web solutions using Python and Django, building robust RESTful APIs, optimizing relational databases, and collaborating on production software applications.',
                technologies: ['Python', 'Django', 'REST API', 'MySQL', 'Git']
            },
            {
                period: '2024 – Present',
                type: 'Freelance',
                role: 'Python / Django Developer',
                company: 'Freelance & Projects',
                description: 'Developing real-world applications including Gym Management Systems, Hotel Booking Websites, and AI-powered utilities.',
                technologies: ['Python', 'Django', 'FastAPI', 'REST API', 'SQLite']
            },
            {
                period: '2023 – 2026',
                type: 'Academic',
                role: 'B.Sc. Information Technology',
                company: 'Noble University, Junagadh',
                description: 'Focusing on advanced computing concepts, relational databases (SQL, SQLite3), and practical Computer Vision. CGPA: 6.35',
                technologies: ['Data Structures', 'DBMS', 'Networking', 'AI/ML', 'Web Dev']
            }
        ],
        education: [
            {
                id: 'edu-msc',
                degree: 'Master of Science in Information Technology (M.Sc. IT)',
                institution: 'Dr. Babasaheb Ambedkar Open University (BAOU) - Ahmedabad (Government University)',
                period: '2026 – Present',
                status: 'PURSUING',
                mode: 'Post Graduation · External Mode',
                duration: 'Duration: 2 Years',
                description: 'Pursuing postgraduate specialization in Software Engineering, Advanced DBMS, Distributed Systems, AI & Data Science while gaining industry backend experience.'
            },
            {
                id: 'edu-bsc',
                degree: 'Bachelor of Science in Information Technology (B.Sc. IT)',
                institution: 'Noble University, Junagadh',
                period: '2023 – 2026',
                status: 'COMPLETED',
                mode: 'Graduation · Regular Mode',
                duration: '3 Years · CGPA: 6.35',
                description: 'Completed 3-year undergraduate degree focused on Python, Django, REST APIs, Data Structures, DBMS, SQL/SQLite3, Computer Networks, and OpenCV Computer Vision.'
            },
            {
                id: 'edu-hsc',
                degree: 'Higher Secondary (HSC)',
                institution: 'Commerce Stream · GSEB',
                period: '2023',
                status: 'COMPLETED',
                mode: 'Higher Secondary (12th)',
                duration: 'Result: 78.41%'
            },
            {
                id: 'edu-ssc',
                degree: 'Secondary School Certificate (SSC)',
                institution: 'Gujarat Secondary Education Board (GSEB)',
                period: '2021',
                status: 'COMPLETED',
                mode: 'Secondary School (10th)',
                duration: 'Result: 67.49%'
            }
        ],
        skills: [
            { name: 'Django', level: '85%', category: 'Web Framework' },
            { name: 'SQL', level: '80%', category: 'Databases' },
            { name: 'Git', level: '85%', category: 'Version Control' },
            { name: 'OpenCV', level: '75%', category: 'Computer Vision' },
            { name: 'JavaScript', level: '75%', category: 'Frontend Logic' },
            { name: 'HTML/CSS', level: '85%', category: 'Web Markup' },
            { name: 'Pandas', level: '70%', category: 'Data Analysis' },
            { name: 'SQLite3', level: '72%', category: 'Database' },
            { name: 'Automation', level: '80%', category: 'Scripting' }
        ],
        certificates: [
            {
                id: 'cert-claude-code',
                title: 'Claude Code in Action',
                issuer: 'Claude Academy',
                category: 'claude',
                date: 'December 17, 2026',
                recipient: 'Milan Rathod',
                image: 'images/certificates/Claude_Code_in_Action_Milan_Rathod.jpg',
                pdfUrl: 'certificates/Claude_Code_in_Action_Milan_Rathod.pdf',
                verifyUrl: 'https://academy.claude.com/verify/bc955026c0c007e2fa5b759cf18662f7',
                tags: ['AI Coding', 'Claude Code', 'Claude Academy']
            },
            {
                id: 'cert-quizoff',
                title: "QuizOff 2026: India's Biggest AI Quiz",
                issuer: 'Unstop · CampusCrew',
                category: 'unstop',
                image: 'images/certificates/quizoff-2026.png',
                verifyUrl: 'images/certificates/quizoff-2026.png',
                tags: ['AI Quiz', 'CampusCrew']
            },
            {
                id: 'cert-chatgpt',
                title: 'AI For Brand Storytelling Using ChatGPT',
                issuer: 'Udemy',
                category: 'udemy',
                image: 'images/certificates/udemy-chatgpt.jpg',
                verifyUrl: 'images/certificates/udemy-chatgpt.jpg',
                tags: ['AI', 'ChatGPT', 'Marketing']
            },
            {
                id: 'cert-copilot',
                title: 'Microsoft Copilot – AI Tools',
                issuer: 'Microsoft · Forage',
                category: 'forage',
                image: 'images/certificates/copilot.jpg',
                verifyUrl: 'images/certificates/copilot.jpg',
                tags: ['Microsoft', 'AI Copilot']
            },
            {
                id: 'cert-tata',
                title: 'Cyber Security Analyst – Tata',
                issuer: 'Tata · Forage',
                category: 'forage',
                image: 'images/certificates/tata-cybersecurity.jpg',
                verifyUrl: 'images/certificates/tata-cybersecurity.jpg',
                tags: ['Cybersecurity', 'Tata']
            },
            {
                id: 'cert-windows',
                title: 'Windows Command Mastery',
                issuer: 'Skill India · NASSCOM',
                category: 'nasscom',
                image: 'images/certificates/Windows Command Mastery.jpg',
                verifyUrl: 'images/certificates/Windows Command Mastery.jpg',
                tags: ['Windows', 'CLI', 'NASSCOM']
            },
            {
                id: 'cert-infosec',
                title: 'Information Security Analyst',
                issuer: 'Skill India · NASSCOM',
                category: 'nasscom',
                image: 'images/certificates/Information Security Analyst.jpg',
                verifyUrl: 'images/certificates/Information Security Analyst.jpg',
                tags: ['Cyber Security', 'NASSCOM']
            },
            {
                id: 'cert-network',
                title: 'Network Security Engineer',
                issuer: 'Skill India · NASSCOM',
                category: 'nasscom',
                image: 'images/certificates/Network Security Engineer.jpg',
                verifyUrl: 'images/certificates/Network Security Engineer.jpg',
                tags: ['Networking', 'Cybersecurity']
            },
            {
                id: 'cert-iot',
                title: 'IoT Security Analyst',
                issuer: 'Skill India · NASSCOM',
                category: 'nasscom',
                image: 'images/certificates/IoT Security Analyst.jpg',
                verifyUrl: 'images/certificates/IoT Security Analyst.jpg',
                tags: ['IoT', 'Security', 'NASSCOM']
            },
            {
                id: 'cert-aidevops',
                title: 'AI DevOps Analyst',
                issuer: 'Skill India · NASSCOM',
                category: 'nasscom',
                image: 'images/certificates/AI Devops Analyst.jpg',
                verifyUrl: 'images/certificates/AI Devops Analyst.jpg',
                tags: ['AI', 'DevOps', 'NASSCOM']
            }
        ],
        projects: [
            {
                id: 'ai',
                title: 'AI Portfolio Assistant',
                description: 'A professional AI assistant built with FastAPI and OpenAI that understands portfolio context and answers visitor questions dynamically.',
                technologies: ['Python', 'FastAPI', 'OpenAI', 'JS'],
                image: '',
                icon: 'fa-robot',
                liveUrl: '',
                codeUrl: ''
            },
            {
                id: 'face-attendance',
                title: 'Face Recognition Attendance System',
                description: 'Real-time face recognition attendance tracking system with Django REST API backend and automated log recording.',
                technologies: ['Python', 'Django', 'OpenCV', 'REST API'],
                image: 'images/face-attendance.png',
                icon: '',
                liveUrl: 'https://face-detection-attendance-woad.vercel.app/home/',
                codeUrl: 'https://github.com/Milan07xt/SEM-06'
            },
            {
                id: 'gym',
                title: 'Gym Management System',
                description: 'Comprehensive Django-based system for managing gym memberships, subscription plans, and payment tracking with an admin dashboard.',
                technologies: ['Python', 'Django', 'SQLite3'],
                image: 'images/gym.jpeg',
                icon: '',
                liveUrl: 'https://django-gym-management-system-websit-one.vercel.app/',
                codeUrl: 'https://github.com/Milan07xt/Django-Gym-Management-System-Website'
            },
            {
                id: 'hotel',
                title: 'Hotel Management Website',
                description: 'Responsive hotel booking website with modern UI design, interactive booking flow, and optimized mobile experience.',
                technologies: ['HTML5', 'CSS3', 'JavaScript'],
                image: 'images/hotel.jpeg',
                icon: '',
                liveUrl: 'https://hotel-website-project-kappa.vercel.app/index.html',
                codeUrl: 'https://github.com/Milan07xt/Hotel-Website-Project'
            },
            {
                id: 'salon',
                title: 'VIP Beauty Salon Rajkot',
                description: 'A polished salon website for VIP Beauty Salon, presenting services, pricing, salon information, and customer inquiries through a responsive experience.',
                technologies: ['HTML5', 'CSS3', 'JavaScript', 'Frontend'],
                image: 'images/vip-beauty-salon-new.png',
                icon: '',
                liveUrl: 'https://vip-beauty-salon-rajkot.vercel.app/',
                codeUrl: 'https://github.com/Milan07xt/VIP_Beauty_Salon_Rajkot'
            },
            {
                id: 'textbook-rag',
                title: 'Textbook RAG Assistant',
                description: 'Retrieval-Augmented Generation assistant built with Python for semantic textbook queries and intelligent Q&A responses.',
                technologies: ['Python', 'RAG', 'LLM', 'NLP'],
                image: '',
                icon: 'fa-brain',
                liveUrl: '',
                codeUrl: ''
            }
        ]
    };

    let cachedPortfolioData = null;

    window.addEventListener('portfolioContentUpdated', (e) => {
        if (e && e.detail) cachedPortfolioData = e.detail;
    });

    function escapeHtml(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function safeHref(url, fallback = '#') {
        if (!url || typeof url !== 'string') return fallback;
        const trimmed = url.trim();
        if (
            trimmed.startsWith('https://') ||
            trimmed.startsWith('http://') ||
            trimmed.startsWith('mailto:') ||
            trimmed.startsWith('tel:') ||
            trimmed.startsWith('#') ||
            trimmed.startsWith('data:application/pdf') ||
            trimmed.startsWith('data:image/') ||
            /^[a-zA-Z0-9._/\- ]+$/.test(trimmed)
        ) {
            return trimmed;
        }
        return fallback;
    }

    async function getLivePortfolioData() {
        if (window.__PORTFOLIO_CONTENT__) {
            cachedPortfolioData = window.__PORTFOLIO_CONTENT__;
            return cachedPortfolioData;
        }
        if (cachedPortfolioData) return cachedPortfolioData;

        try {
            const localSynced = localStorage.getItem('milan_portfolio_synced_content');
            if (localSynced) {
                const parsed = JSON.parse(localSynced);
                if (parsed && parsed.content) {
                    cachedPortfolioData = parsed.content;
                    return cachedPortfolioData;
                }
            }
        } catch (e) {}

        try {
            const res = await fetch('/api/portfolio-content', { cache: 'no-store' });
            if (res.ok) {
                cachedPortfolioData = await res.json();
                return cachedPortfolioData;
            }
        } catch (e) {}

        try {
            const res = await fetch('portfolio-content.json', { cache: 'no-store' });
            if (res.ok) {
                cachedPortfolioData = await res.json();
                return cachedPortfolioData;
            }
        } catch (e) {}

        return DEFAULT_PORTFOLIO_SNAPSHOT;
    }

    function buildAboutMilanPayload(rawData) {
        const data = rawData || DEFAULT_PORTFOLIO_SNAPSHOT;
        const p = Object.assign({}, DEFAULT_PORTFOLIO_SNAPSHOT.profile, data.profile || {});
        const s = Object.assign({}, DEFAULT_PORTFOLIO_SNAPSHOT.stats, data.stats || {});
        const r = Object.assign({}, DEFAULT_PORTFOLIO_SNAPSHOT.recruiter, data.recruiter || {});
        const experiences = Array.isArray(data.experiences) && data.experiences.length ? data.experiences : DEFAULT_PORTFOLIO_SNAPSHOT.experiences;
        const education = Array.isArray(data.education) && data.education.length ? data.education : DEFAULT_PORTFOLIO_SNAPSHOT.education;
        const skills = Array.isArray(data.skills) && data.skills.length ? data.skills : DEFAULT_PORTFOLIO_SNAPSHOT.skills;
        const projects = Array.isArray(data.projects) ? data.projects : [];
        const certificates = Array.isArray(data.certificates) ? data.certificates : [];

        const digits = (p.phone || '+91 9327599254').replace(/\D/g, '');
        const whatsappUrl = digits ? `https://wa.me/${digits}` : '';
        const githubHandle = p.github ? p.github.replace(/\/+$/, '').split('/').pop() : 'Milan07xt';
        const linkedinHandle = p.linkedin ? p.linkedin.replace(/\/+$/, '').split('/').pop() : 'milan-rathod07';
        const instaHandle = p.instagram ? '@' + (p.instagram.replace(/\/+$/, '').split('/').pop() || 'milan._.07xt') : '@milan._.07xt';

        const expHtml = experiences.map(exp => `
            <div class="ai-about-item">
                <div class="ai-about-item-top">
                    <strong>${escapeHtml(exp.role)}</strong>
                    <span class="ai-about-badge">${escapeHtml(exp.period || '')}</span>
                </div>
                <div class="ai-about-item-sub">${escapeHtml(exp.company || '')}${exp.type ? ` · ${escapeHtml(exp.type)}` : ''}</div>
                ${exp.description ? `<p class="ai-about-item-desc">${escapeHtml(exp.description)}</p>` : ''}
                ${Array.isArray(exp.technologies) && exp.technologies.length ? `
                    <div class="ai-about-mini-tags">
                        ${exp.technologies.map(t => `<span>${escapeHtml(t)}</span>`).join('')}
                    </div>
                ` : ''}
            </div>
        `).join('');

        const eduHtml = education.map(edu => `
            <div class="ai-about-item">
                <div class="ai-about-item-top">
                    <strong>${escapeHtml(edu.degree)}</strong>
                    ${edu.status ? `<span class="ai-about-badge ${String(edu.status).toUpperCase() === 'PURSUING' ? 'pursuing' : 'completed'}">${escapeHtml(edu.status)}</span>` : ''}
                </div>
                <div class="ai-about-item-sub">${escapeHtml(edu.institution || '')}</div>
                <div class="ai-about-item-meta">${[edu.period, edu.mode, edu.duration].filter(Boolean).map(escapeHtml).join(' · ')}</div>
            </div>
        `).join('');

        const skillsHtml = skills.map(sk => `
            <span class="ai-about-chip">${escapeHtml(sk.name)}${sk.level ? ` <em>${escapeHtml(sk.level)}</em>` : ''}</span>
        `).join('');

        const projHtml = projects.length ? `
            <div class="ai-about-section">
                <h6><i class="fa-solid fa-laptop-code"></i> Key Projects (${projects.length})</h6>
                <div class="ai-about-projects">
                    ${projects.map(pr => `
                        <div class="ai-about-proj-row">
                            <div class="ai-about-proj-info">
                                <strong>${escapeHtml(pr.title)}</strong>
                                <span>${escapeHtml(pr.description || '')}</span>
                            </div>
                            <div class="ai-about-proj-links">
                                ${pr.liveUrl ? `<a href="${safeHref(pr.liveUrl)}" target="_blank" rel="noopener noreferrer" title="Live Demo"><i class="fa-solid fa-arrow-up-right-from-square"></i></a>` : ''}
                                ${pr.codeUrl ? `<a href="${safeHref(pr.codeUrl)}" target="_blank" rel="noopener noreferrer" title="Source Code"><i class="fa-brands fa-github"></i></a>` : ''}
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        ` : '';

        const certHtml = certificates.length ? `
            <div class="ai-about-section">
                <h6><i class="fa-solid fa-award"></i> Certifications (${certificates.length})</h6>
                <div class="ai-about-chips">
                    ${certificates.map(c => `<span class="ai-about-chip cert">${escapeHtml(c.title)}</span>`).join('')}
                </div>
            </div>
        ` : '';

        const html = `
            <div class="ai-about-card">
                <div class="ai-about-hero">
                    <img class="ai-about-avatar" src="${safeHref(p.profileImage, 'images/Profile.jpeg')}" alt="${escapeHtml(p.name)}" onerror="this.style.display='none'">
                    <div class="ai-about-identity">
                        <div class="ai-about-name-row">
                            <h4>${escapeHtml(p.name)}</h4>
                            <span class="ai-about-status"><span class="status-dot"></span> Open to Work</span>
                        </div>
                        <div class="ai-about-role">${escapeHtml(p.role)}</div>
                        <div class="ai-about-loc"><i class="fa-solid fa-location-dot"></i> ${escapeHtml(p.location)}</div>
                    </div>
                </div>

                <div class="ai-about-bio-box">
                    ${p.headline ? `<div class="ai-about-headline">${escapeHtml(p.headline)}</div>` : ''}
                    ${p.aboutBio ? `<p>${escapeHtml(p.aboutBio)}</p>` : ''}
                    ${p.bio ? `<p>${escapeHtml(p.bio)}</p>` : ''}
                    ${r.summary && r.summary !== p.bio ? `<p class="ai-about-summary-note"><i class="fa-solid fa-bullseye"></i> ${escapeHtml(r.summary)}</p>` : ''}
                </div>

                <div class="ai-about-stats">
                    <div class="ai-about-stat"><strong>${escapeHtml(s.projects || `${projects.length || 6}+`)}</strong><span>Projects</span></div>
                    <div class="ai-about-stat"><strong>${escapeHtml(s.certificates || `${certificates.length || 10}+`)}</strong><span>Certificates</span></div>
                    <div class="ai-about-stat"><strong>${escapeHtml(s.technologies || '10+')}</strong><span>Technologies</span></div>
                    <div class="ai-about-stat"><strong>${escapeHtml(s.cgpa || '6.35')}</strong><span>CGPA</span></div>
                </div>

                <div class="ai-about-section">
                    <h6><i class="fa-solid fa-briefcase"></i> Experience (${experiences.length})</h6>
                    <div class="ai-about-list">${expHtml}</div>
                </div>

                <div class="ai-about-section">
                    <h6><i class="fa-solid fa-graduation-cap"></i> Education (${education.length})</h6>
                    <div class="ai-about-list">${eduHtml}</div>
                </div>

                <div class="ai-about-section">
                    <h6><i class="fa-solid fa-code"></i> Core Skills & Focus</h6>
                    <div class="ai-about-chips">${skillsHtml}</div>
                </div>

                ${projHtml}
                ${certHtml}

                <div class="ai-about-section">
                    <h6><i class="fa-solid fa-address-card"></i> Contact & Links</h6>
                    <div class="ai-about-links">
                        ${p.resumeUrl ? `<a class="ai-about-link primary" href="${safeHref(p.resumeUrl)}" download><i class="fa-solid fa-file-pdf"></i> Resume</a>` : ''}
                        ${p.email ? `<a class="ai-about-link" href="mailto:${escapeHtml(p.email)}"><i class="fa-solid fa-envelope"></i> ${escapeHtml(p.email)}</a>` : ''}
                        ${whatsappUrl ? `<a class="ai-about-link" href="${whatsappUrl}" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-whatsapp"></i> ${escapeHtml(p.phone)}</a>` : ''}
                        ${p.github ? `<a class="ai-about-link" href="${safeHref(p.github)}" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-github"></i> @${escapeHtml(githubHandle)}</a>` : ''}
                        ${p.linkedin ? `<a class="ai-about-link" href="${safeHref(p.linkedin)}" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-linkedin"></i> ${escapeHtml(linkedinHandle)}</a>` : ''}
                        ${p.instagram ? `<a class="ai-about-link" href="${safeHref(p.instagram)}" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-instagram"></i> ${escapeHtml(instaHandle)}</a>` : ''}
                        <a class="ai-about-link" href="#about"><i class="fa-solid fa-arrow-down"></i> Go to About Section</a>
                    </div>
                </div>
            </div>
        `;

        const copyText = [
            `${p.name} — ${p.role} (${p.location})`,
            p.headline,
            p.aboutBio,
            p.bio,
            `Stats: ${s.projects} Projects | ${s.certificates} Certificates | ${s.technologies} Technologies | ${s.cgpa} CGPA`,
            `Experience:\n` + experiences.map(e => `- ${e.role} at ${e.company} (${e.period}): ${e.description}`).join('\n'),
            `Education:\n` + education.map(e => `- ${e.degree} — ${e.institution} (${e.period}, ${e.duration || e.status})`).join('\n'),
            `Skills: ` + skills.map(sk => `${sk.name} (${sk.level})`).join(', '),
            `Contact: ${p.email} | ${p.phone} | GitHub: ${p.github} | LinkedIn: ${p.linkedin}`
        ].filter(Boolean).join('\n\n');

        return { html, copyText };
    }

    function isAboutMilanQuery(text) {
        const q = (text || '').trim().toLowerCase();
        return (
            q === 'about milan' ||
            q === 'about' ||
            q === 'about me' ||
            q === 'who is milan' ||
            q === 'who is milan rathod' ||
            q === 'tell me about milan' ||
            q === 'all about details' ||
            q === 'milan details' ||
            q === 'milan about'
        );
    }

    function buildSkillsPayload(rawData) {
        const data = rawData || DEFAULT_PORTFOLIO_SNAPSHOT;
        const p = Object.assign({}, DEFAULT_PORTFOLIO_SNAPSHOT.profile, data.profile || {});
        const s = Object.assign({}, DEFAULT_PORTFOLIO_SNAPSHOT.stats, data.stats || {});
        const r = Object.assign({}, DEFAULT_PORTFOLIO_SNAPSHOT.recruiter, data.recruiter || {});
        const skills = Array.isArray(data.skills) && data.skills.length ? data.skills : DEFAULT_PORTFOLIO_SNAPSHOT.skills;
        const experiences = Array.isArray(data.experiences) && data.experiences.length ? data.experiences : DEFAULT_PORTFOLIO_SNAPSHOT.experiences;
        const projects = Array.isArray(data.projects) ? data.projects : [];

        // Build full list starting with Python Core + all configured skills
        const hasPython = skills.some(sk => String(sk.name || '').toLowerCase() === 'python');
        const allGalaxySkills = hasPython
            ? skills
            : [{ name: 'Python', level: '90%', category: 'Core Language', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' }, ...skills];

        // Collect extra technologies from recruiter, experiences, and projects not already in galaxy skills
        const knownSet = new Set(allGalaxySkills.map(sk => String(sk.name || '').trim().toLowerCase()));
        const extraTechs = [];
        const addTech = (tech) => {
            const clean = String(tech || '').trim();
            if (!clean) return;
            const key = clean.toLowerCase();
            if (!knownSet.has(key)) {
                knownSet.add(key);
                extraTechs.push(clean);
            }
        };

        if (r.coreSkills) {
            String(r.coreSkills).split(',').forEach(addTech);
        }
        experiences.forEach(exp => {
            if (Array.isArray(exp.technologies)) exp.technologies.forEach(addTech);
        });
        projects.forEach(pr => {
            if (Array.isArray(pr.technologies)) pr.technologies.forEach(addTech);
        });

        const skillRowsHtml = allGalaxySkills.map(sk => {
            const pctNum = Math.min(100, Math.max(10, parseInt(String(sk.level || '80').replace(/[^0-9]/g, ''), 10) || 80));
            const iconVal = String(sk.icon || '');
            let iconHtml = '<i class="fa-solid fa-code"></i>';
            if (iconVal.startsWith('http') || iconVal.startsWith('images/')) {
                iconHtml = `<img src="${safeHref(iconVal)}" alt="${escapeHtml(sk.name)}" onerror="this.style.display='none'">`;
            } else if (iconVal.includes('fa-')) {
                iconHtml = `<i class="${escapeHtml(iconVal)}"></i>`;
            }

            return `
                <div class="ai-skill-row">
                    <div class="ai-skill-top">
                        <div class="ai-skill-name-wrap">
                            <span class="ai-skill-icon">${iconHtml}</span>
                            <div>
                                <strong>${escapeHtml(sk.name)}</strong>
                                ${sk.category ? `<span class="ai-skill-cat">${escapeHtml(sk.category)}</span>` : ''}
                            </div>
                        </div>
                        <span class="ai-skill-pct">${escapeHtml(sk.level || `${pctNum}%`)}</span>
                    </div>
                    <div class="ai-skill-bar-track">
                        <div class="ai-skill-bar-fill" style="width: ${pctNum}%"></div>
                    </div>
                </div>
            `;
        }).join('');

        const extraHtml = extraTechs.length ? `
            <div class="ai-about-section">
                <h6><i class="fa-solid fa-layer-group"></i> Additional Tech Stack & Tools (${extraTechs.length})</h6>
                <div class="ai-about-chips">
                    ${extraTechs.map(t => `<span class="ai-about-chip">${escapeHtml(t)}</span>`).join('')}
                </div>
            </div>
        ` : '';

        const html = `
            <div class="ai-about-card ai-skills-card">
                <div class="ai-about-hero">
                    <div class="ai-skill-hero-badge">
                        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" alt="Python" width="32" height="32">
                    </div>
                    <div class="ai-about-identity">
                        <div class="ai-about-name-row">
                            <h4>${escapeHtml(p.name)}'s Technical Skills</h4>
                            <span class="ai-about-status"><span class="status-dot"></span> ${escapeHtml(s.technologies || `${allGalaxySkills.length}+`)} Technologies</span>
                        </div>
                        <div class="ai-about-role">Python Backend · Django · FastAPI · REST APIs · AI/ML & Databases</div>
                    </div>
                </div>

                <div class="ai-about-section">
                    <h6><i class="fa-solid fa-sliders"></i> Python Skills Galaxy & Proficiency (${allGalaxySkills.length})</h6>
                    <div class="ai-skills-list">
                        ${skillRowsHtml}
                    </div>
                </div>

                ${extraHtml}

                <div class="ai-about-section">
                    <h6><i class="fa-solid fa-bolt"></i> Core Engineering Focus</h6>
                    <div class="ai-about-list">
                        <div class="ai-about-item">
                            <div class="ai-about-item-top">
                                <strong>Backend Architecture & REST APIs</strong>
                                <span class="ai-about-badge">Primary</span>
                            </div>
                            <p class="ai-about-item-desc">Building scalable backend services, authentication, ORM models, and RESTful APIs using Python, Django, Django REST Framework, and FastAPI.</p>
                        </div>
                        <div class="ai-about-item">
                            <div class="ai-about-item-top">
                                <strong>Databases, Data Analytics & AI / Computer Vision</strong>
                                <span class="ai-about-badge completed">Applied</span>
                            </div>
                            <p class="ai-about-item-desc">Designing relational schemas in SQL, SQLite3 & MySQL, processing data with Pandas, and building OpenCV & LLM/RAG AI applications.</p>
                        </div>
                    </div>
                </div>

                <div class="ai-about-links">
                    <a class="ai-about-link primary" href="#skills"><i class="fa-solid fa-atom"></i> Explore Skills Galaxy</a>
                    <a class="ai-about-link" href="#projects"><i class="fa-solid fa-rocket"></i> View Projects</a>
                    ${p.resumeUrl ? `<a class="ai-about-link" href="${safeHref(p.resumeUrl)}" download><i class="fa-solid fa-file-pdf"></i> Resume</a>` : ''}
                </div>
            </div>
        `;

        const copyText = [
            `${p.name}'s Technical Skills (${s.technologies || `${allGalaxySkills.length}+`} Technologies)`,
            `Core Stack & Proficiency:\n` + allGalaxySkills.map(sk => `- ${sk.name} (${sk.level || 'Proficient'})${sk.category ? ` — ${sk.category}` : ''}`).join('\n'),
            extraTechs.length ? `Additional Technologies & Tools: ${extraTechs.join(', ')}` : '',
            `Core Focus: Python Backend, Django, FastAPI, REST APIs, SQL/SQLite3/MySQL, OpenCV, Pandas, Automation, Git.`
        ].filter(Boolean).join('\n\n');

        return { html, copyText };
    }

    function isSkillsQuery(text) {
        const q = (text || '').trim().toLowerCase();
        return (
            q === 'skills' ||
            q === 'skill' ||
            q === 'my skills' ||
            q === 'all skills' ||
            q === 'skills details' ||
            q === 'all skills details' ||
            q === 'technical skills' ||
            q === 'tech stack' ||
            q === 'skills galaxy' ||
            q === 'what are milan\'s skills' ||
            q === 'show skills'
        );
    }

    function buildDataAnalyticsPayload(rawData) {
        const data = rawData || DEFAULT_PORTFOLIO_SNAPSHOT;
        const p = Object.assign({}, DEFAULT_PORTFOLIO_SNAPSHOT.profile, data.profile || {});
        const skills = Array.isArray(data.skills) && data.skills.length ? data.skills : DEFAULT_PORTFOLIO_SNAPSHOT.skills;
        const experiences = Array.isArray(data.experiences) && data.experiences.length ? data.experiences : DEFAULT_PORTFOLIO_SNAPSHOT.experiences;
        const projects = Array.isArray(data.projects) ? data.projects : [];

        // Match data/database/analytics skills from live skills list
        const dataRegex = /(sql|sqlite|mysql|postgres|pandas|numpy|data|dbms|analytics|chart|bi|excel|power)/i;
        const matchedSkills = skills.filter(sk =>
            dataRegex.test(sk.name || '') || dataRegex.test(sk.category || '')
        );
        const analyticsSkills = matchedSkills.length ? matchedSkills : [
            { name: 'SQL', level: '80%', category: 'Databases', icon: 'fa-solid fa-database' },
            { name: 'SQLite3', level: '72%', category: 'Database', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg' },
            { name: 'Pandas', level: '70%', category: 'Data Analysis', icon: 'fa-solid fa-chart-bar' }
        ];

        // Match data/database-related experiences
        const matchedExp = experiences.filter(exp =>
            dataRegex.test(exp.description || '') ||
            dataRegex.test(exp.role || '') ||
            (Array.isArray(exp.technologies) && exp.technologies.some(t => dataRegex.test(t)))
        );

        // Match data/database-related projects
        const matchedProjects = projects.filter(pr =>
            dataRegex.test(pr.description || '') ||
            dataRegex.test(pr.title || '') ||
            (Array.isArray(pr.technologies) && pr.technologies.some(t => dataRegex.test(t))) ||
            /attendance|gym|rag/i.test(pr.title || '')
        );

        const skillBarsHtml = analyticsSkills.map(sk => {
            const pctNum = Math.min(100, Math.max(10, parseInt(String(sk.level || '75').replace(/[^0-9]/g, ''), 10) || 75));
            const iconVal = String(sk.icon || '');
            let iconHtml = '<i class="fa-solid fa-database"></i>';
            if (iconVal.startsWith('http') || iconVal.startsWith('images/')) {
                iconHtml = `<img src="${safeHref(iconVal)}" alt="${escapeHtml(sk.name)}" onerror="this.style.display='none'">`;
            } else if (iconVal.includes('fa-')) {
                iconHtml = `<i class="${escapeHtml(iconVal)}"></i>`;
            }
            return `
                <div class="ai-skill-row">
                    <div class="ai-skill-top">
                        <div class="ai-skill-name-wrap">
                            <span class="ai-skill-icon">${iconHtml}</span>
                            <div>
                                <strong>${escapeHtml(sk.name)}</strong>
                                ${sk.category ? `<span class="ai-skill-cat">${escapeHtml(sk.category)}</span>` : ''}
                            </div>
                        </div>
                        <span class="ai-skill-pct">${escapeHtml(sk.level || `${pctNum}%`)}</span>
                    </div>
                    <div class="ai-skill-bar-track">
                        <div class="ai-skill-bar-fill analytics" style="width: ${pctNum}%"></div>
                    </div>
                </div>
            `;
        }).join('');

        const toolsChips = ['Python', 'Pandas', 'NumPy', 'SQL', 'SQLite3', 'MySQL', 'DBMS', 'Django ORM', 'Data Cleaning', 'Query Optimization'];

        const expHtml = matchedExp.length ? `
            <div class="ai-about-section">
                <h6><i class="fa-solid fa-briefcase"></i> Applied Database & Analytics Experience (${matchedExp.length})</h6>
                <div class="ai-about-list">
                    ${matchedExp.map(exp => `
                        <div class="ai-about-item">
                            <div class="ai-about-item-top">
                                <strong>${escapeHtml(exp.role)}</strong>
                                <span class="ai-about-badge">${escapeHtml(exp.period || '')}</span>
                            </div>
                            <div class="ai-about-item-sub">${escapeHtml(exp.company || '')}</div>
                            ${exp.description ? `<p class="ai-about-item-desc">${escapeHtml(exp.description)}</p>` : ''}
                        </div>
                    `).join('')}
                </div>
            </div>
        ` : '';

        const projHtml = matchedProjects.length ? `
            <div class="ai-about-section">
                <h6><i class="fa-solid fa-table-columns"></i> Data-Backed Projects (${matchedProjects.length})</h6>
                <div class="ai-about-projects">
                    ${matchedProjects.map(pr => `
                        <div class="ai-about-proj-row">
                            <div class="ai-about-proj-info">
                                <strong>${escapeHtml(pr.title)}</strong>
                                <span>${escapeHtml(pr.description || '')}</span>
                            </div>
                            <div class="ai-about-proj-links">
                                ${pr.liveUrl ? `<a href="${safeHref(pr.liveUrl)}" target="_blank" rel="noopener noreferrer" title="Live Demo"><i class="fa-solid fa-arrow-up-right-from-square"></i></a>` : ''}
                                ${pr.codeUrl ? `<a href="${safeHref(pr.codeUrl)}" target="_blank" rel="noopener noreferrer" title="Source Code"><i class="fa-brands fa-github"></i></a>` : ''}
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        ` : '';

        const html = `
            <div class="ai-about-card ai-analytics-card">
                <div class="ai-about-hero">
                    <div class="ai-analytics-hero-badge">
                        <i class="fa-solid fa-chart-simple"></i>
                    </div>
                    <div class="ai-about-identity">
                        <div class="ai-about-name-row">
                            <h4>Data Analytics & Databases</h4>
                            <span class="ai-about-status"><span class="status-dot"></span> SQL · Pandas · DBMS</span>
                        </div>
                        <div class="ai-about-role">${escapeHtml(p.name)} · Data Processing, Relational Modeling & Insights</div>
                    </div>
                </div>

                <div class="ai-about-bio-box">
                    <div class="ai-about-headline">Transforming Raw Records into Structured, Queryable Systems</div>
                    <p>Experienced in relational database design, SQL/SQLite3/MySQL optimization, and Python-based data analysis with Pandas and NumPy—powering real-time tracking, automated logging, and clean reporting pipelines.</p>
                </div>

                <div class="ai-about-section">
                    <h6><i class="fa-solid fa-chart-column"></i> Core Analytics & Database Proficiency (${analyticsSkills.length})</h6>
                    <div class="ai-skills-list">
                        ${skillBarsHtml}
                    </div>
                </div>

                <div class="ai-about-section">
                    <h6><i class="fa-solid fa-gears"></i> Analytics Capabilities</h6>
                    <div class="ai-about-list">
                        <div class="ai-about-item">
                            <div class="ai-about-item-top">
                                <strong>Python Data Analysis & Cleaning</strong>
                                <span class="ai-about-badge">Pandas & NumPy</span>
                            </div>
                            <p class="ai-about-item-desc">Dataset cleaning, filtering, aggregation, and structured insight extraction for automation and ML workflows.</p>
                        </div>
                        <div class="ai-about-item">
                            <div class="ai-about-item-top">
                                <strong>Relational Schema & Query Optimization</strong>
                                <span class="ai-about-badge completed">SQL · SQLite3 · MySQL</span>
                            </div>
                            <p class="ai-about-item-desc">Designing normalized schemas, indexed queries, and Django ORM backends for attendance logs, billing, and membership dashboards.</p>
                        </div>
                    </div>
                </div>

                <div class="ai-about-section">
                    <h6><i class="fa-solid fa-toolbox"></i> Data & Analytics Stack</h6>
                    <div class="ai-about-chips">
                        ${toolsChips.map(t => `<span class="ai-about-chip">${escapeHtml(t)}</span>`).join('')}
                    </div>
                </div>

                ${expHtml}
                ${projHtml}

                <div class="ai-about-links">
                    <a class="ai-about-link primary" href="#skills"><i class="fa-solid fa-chart-pie"></i> Explore Skills Galaxy</a>
                    <a class="ai-about-link" href="#projects"><i class="fa-solid fa-laptop-code"></i> View Projects</a>
                    <a class="ai-about-link" href="#experience"><i class="fa-solid fa-briefcase"></i> Experience</a>
                </div>
            </div>
        `;

        const copyText = [
            `${p.name} — Data Analytics & Database Details`,
            `Core Proficiency:\n` + analyticsSkills.map(sk => `- ${sk.name} (${sk.level}) — ${sk.category}`).join('\n'),
            `Capabilities:\n- Python Data Analysis & Cleaning (Pandas, NumPy)\n- Relational Schema & Query Optimization (SQL, SQLite3, MySQL, DBMS, Django ORM)`,
            matchedExp.length ? `Applied Experience:\n` + matchedExp.map(e => `- ${e.role} @ ${e.company} (${e.period}): ${e.description}`).join('\n') : '',
            matchedProjects.length ? `Data-Backed Projects:\n` + matchedProjects.map(pr => `- ${pr.title}: ${pr.description}`).join('\n') : ''
        ].filter(Boolean).join('\n\n');

        return { html, copyText };
    }

    function isDataAnalyticsQuery(text) {
        const q = (text || '').trim().toLowerCase();
        return (
            q === 'data analytics' ||
            q === 'analytics' ||
            q === 'my data analytics' ||
            q === 'all data analytics' ||
            q === 'data analytics details' ||
            q === 'all data analytics details' ||
            q === 'data analysis' ||
            q === 'databases' ||
            q === 'sql and pandas' ||
            q === 'show data analytics'
        );
    }

    function buildProjectsPayload(rawData) {
        const data = rawData || DEFAULT_PORTFOLIO_SNAPSHOT;
        const p = Object.assign({}, DEFAULT_PORTFOLIO_SNAPSHOT.profile, data.profile || {});
        const s = Object.assign({}, DEFAULT_PORTFOLIO_SNAPSHOT.stats, data.stats || {});
        const projects = Array.isArray(data.projects) && data.projects.length ? data.projects : DEFAULT_PORTFOLIO_SNAPSHOT.projects;

        const projectCardsHtml = projects.map((pr, idx) => {
            const thumbHtml = pr.image
                ? `<img class="ai-proj-thumb" src="${safeHref(pr.image)}" alt="${escapeHtml(pr.title)}" onerror="this.style.display='none'">`
                : `<div class="ai-proj-thumb-icon"><i class="fa-solid ${escapeHtml(pr.icon || 'fa-laptop-code')}"></i></div>`;

            const techChips = Array.isArray(pr.technologies) && pr.technologies.length
                ? `<div class="ai-about-mini-tags">${pr.technologies.map(t => `<span>${escapeHtml(t)}</span>`).join('')}</div>`
                : '';

            const linksHtml = (pr.liveUrl || pr.codeUrl) ? `
                <div class="ai-proj-actions">
                    ${pr.liveUrl ? `<a class="ai-proj-btn live" href="${safeHref(pr.liveUrl)}" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-arrow-up-right-from-square"></i> Live Demo</a>` : ''}
                    ${pr.codeUrl ? `<a class="ai-proj-btn code" href="${safeHref(pr.codeUrl)}" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-github"></i> GitHub Code</a>` : ''}
                </div>
            ` : '';

            return `
                <div class="ai-proj-detail-card">
                    <div class="ai-proj-detail-head">
                        ${thumbHtml}
                        <div class="ai-proj-detail-meta">
                            <div class="ai-about-item-top">
                                <strong>${escapeHtml(pr.title)}</strong>
                                <span class="ai-about-badge">#${idx + 1}</span>
                            </div>
                            ${pr.description ? `<p class="ai-about-item-desc">${escapeHtml(pr.description)}</p>` : ''}
                        </div>
                    </div>
                    ${techChips}
                    ${linksHtml}
                </div>
            `;
        }).join('');

        const html = `
            <div class="ai-about-card ai-projects-card">
                <div class="ai-about-hero">
                    <div class="ai-proj-hero-badge">
                        <i class="fa-solid fa-rocket"></i>
                    </div>
                    <div class="ai-about-identity">
                        <div class="ai-about-name-row">
                            <h4>${escapeHtml(p.name)}'s Projects</h4>
                            <span class="ai-about-status"><span class="status-dot"></span> ${escapeHtml(s.projects || `${projects.length}+`)} Projects Built</span>
                        </div>
                        <div class="ai-about-role">Python · Django · FastAPI · OpenCV · Full-Stack Web Applications</div>
                    </div>
                </div>

                <div class="ai-about-section">
                    <h6><i class="fa-solid fa-folder-open"></i> All Featured Projects (${projects.length})</h6>
                    <div class="ai-proj-details-list">
                        ${projectCardsHtml}
                    </div>
                </div>

                <div class="ai-about-links">
                    <a class="ai-about-link primary" href="#projects"><i class="fa-solid fa-grid-2"></i> Open Projects Section</a>
                    ${p.github ? `<a class="ai-about-link" href="${safeHref(p.github)}" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-github"></i> All GitHub Repos</a>` : ''}
                    <a class="ai-about-link" href="#contact"><i class="fa-solid fa-paper-plane"></i> Discuss a Project</a>
                </div>
            </div>
        `;

        const copyText = [
            `${p.name}'s Featured Projects (${projects.length})`,
            projects.map((pr, idx) => {
                const tech = Array.isArray(pr.technologies) && pr.technologies.length ? ` [${pr.technologies.join(', ')}]` : '';
                const links = [pr.liveUrl ? `Live: ${pr.liveUrl}` : '', pr.codeUrl ? `Code: ${pr.codeUrl}` : ''].filter(Boolean).join(' | ');
                return `${idx + 1}. ${pr.title}${tech}\n   ${pr.description || ''}${links ? `\n   ${links}` : ''}`;
            }).join('\n\n')
        ].filter(Boolean).join('\n\n');

        return { html, copyText };
    }

    function isProjectsQuery(text) {
        const q = (text || '').trim().toLowerCase();
        return (
            q === 'projects' ||
            q === 'project' ||
            q === 'show projects' ||
            q === 'my projects' ||
            q === 'all projects' ||
            q === 'projects details' ||
            q === 'all projects details' ||
            q === 'project details' ||
            q === 'featured projects' ||
            q === 'list projects' ||
            q === 'portfolio projects'
        );
    }

    function buildCertificatesPayload(rawData) {
        const data = rawData || DEFAULT_PORTFOLIO_SNAPSHOT;
        const p = Object.assign({}, DEFAULT_PORTFOLIO_SNAPSHOT.profile, data.profile || {});
        const s = Object.assign({}, DEFAULT_PORTFOLIO_SNAPSHOT.stats, data.stats || {});
        const certificates = Array.isArray(data.certificates) && data.certificates.length ? data.certificates : DEFAULT_PORTFOLIO_SNAPSHOT.certificates;

        const certCardsHtml = certificates.map((c, idx) => {
            const thumbHtml = c.image
                ? `<img class="ai-cert-thumb" src="${safeHref(c.image)}" alt="${escapeHtml(c.title)}" onerror="this.style.display='none'">`
                : `<div class="ai-cert-thumb-icon"><i class="fa-solid fa-award"></i></div>`;

            const tagsHtml = Array.isArray(c.tags) && c.tags.length
                ? `<div class="ai-about-mini-tags">${c.tags.map(t => `<span>${escapeHtml(t)}</span>`).join('')}</div>`
                : '';

            const verifyLink = c.verifyUrl || c.image;
            const viewLink = c.pdfUrl || verifyLink;
            const actionsHtml = (viewLink || verifyLink) ? `
                <div class="ai-proj-actions">
                    ${viewLink ? `<a class="ai-cert-verify-btn" href="${safeHref(viewLink)}" target="_blank" rel="noopener noreferrer"><i class="fa-solid ${c.pdfUrl ? 'fa-file-pdf' : 'fa-certificate'}"></i> View Certificate</a>` : ''}
                    ${c.pdfUrl && verifyLink && verifyLink !== c.pdfUrl ? `<a class="ai-cert-verify-btn" href="${safeHref(verifyLink)}" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-certificate"></i> Verify Certificate</a>` : ''}
                </div>
            ` : '';

            return `
                <div class="ai-cert-detail-card">
                    <div class="ai-proj-detail-head">
                        ${thumbHtml}
                        <div class="ai-proj-detail-meta">
                            <div class="ai-about-item-top">
                                <strong>${escapeHtml(c.title)}</strong>
                                <span class="ai-cert-cat-badge">${escapeHtml((c.category || 'cert').toUpperCase())} · #${idx + 1}</span>
                            </div>
                            <div class="ai-about-item-sub">${escapeHtml(c.issuer || 'Verified Certification')}${c.date ? ` · ${escapeHtml(c.date)}` : ''}</div>
                        </div>
                    </div>
                    ${tagsHtml}
                    ${actionsHtml}
                </div>
            `;
        }).join('');

        const html = `
            <div class="ai-about-card ai-certs-card">
                <div class="ai-about-hero">
                    <div class="ai-cert-hero-badge">
                        <i class="fa-solid fa-trophy"></i>
                    </div>
                    <div class="ai-about-identity">
                        <div class="ai-about-name-row">
                            <h4>${escapeHtml(p.name)}'s Certifications</h4>
                            <span class="ai-about-status"><span class="status-dot"></span> ${escapeHtml(s.certificates || `${certificates.length}+`)} Verified</span>
                        </div>
                        <div class="ai-about-role">Claude Academy · Skill India · NASSCOM · Microsoft · Tata · Udemy · Unstop</div>
                    </div>
                </div>

                <div class="ai-about-section">
                    <h6><i class="fa-solid fa-award"></i> All Certificates & Achievements (${certificates.length})</h6>
                    <div class="ai-proj-details-list">
                        ${certCardsHtml}
                    </div>
                </div>

                <div class="ai-about-links">
                    <a class="ai-about-link primary" href="#certificates"><i class="fa-solid fa-trophy"></i> Open Certificates Gallery</a>
                    <a class="ai-about-link" href="#about"><i class="fa-solid fa-user"></i> About Milan</a>
                    ${p.resumeUrl ? `<a class="ai-about-link" href="${safeHref(p.resumeUrl)}" download><i class="fa-solid fa-file-pdf"></i> Resume</a>` : ''}
                </div>
            </div>
        `;

        const copyText = [
            `${p.name}'s Certifications & Achievements (${certificates.length})`,
            certificates.map((c, idx) => {
                const tags = Array.isArray(c.tags) && c.tags.length ? ` [${c.tags.join(', ')}]` : '';
                return `${idx + 1}. ${c.title} — ${c.issuer || 'Verified'}${tags}`;
            }).join('\n')
        ].filter(Boolean).join('\n\n');

        return { html, copyText };
    }

    function isCertificatesQuery(text) {
        const q = (text || '').trim().toLowerCase();
        return (
            q === 'certificates' ||
            q === 'certificate' ||
            q === 'my certificates' ||
            q === 'all certificates' ||
            q === 'certificates details' ||
            q === 'all certificates details' ||
            q === 'certificate details' ||
            q === 'certifications' ||
            q === 'show certificates' ||
            q === 'achievements'
        );
    }

    function buildEducationPayload(rawData) {
        const data = rawData || DEFAULT_PORTFOLIO_SNAPSHOT;
        const p = Object.assign({}, DEFAULT_PORTFOLIO_SNAPSHOT.profile, data.profile || {});
        const s = Object.assign({}, DEFAULT_PORTFOLIO_SNAPSHOT.stats, data.stats || {});
        const education = Array.isArray(data.education) && data.education.length ? data.education : DEFAULT_PORTFOLIO_SNAPSHOT.education;

        const hasHsc = education.some(e => /hsc|higher secondary/i.test(e.degree || ''));
        const hasSsc = education.some(e => /ssc|secondary school/i.test(e.degree || ''));

        const semScores = [
            { sem: 'Sem 1', val: '6.83', pct: 68.3 },
            { sem: 'Sem 2', val: '5.67', pct: 56.7 },
            { sem: 'Sem 3', val: '6.09', pct: 60.9 },
            { sem: 'Sem 4', val: '6.36', pct: 63.6 },
            { sem: 'Sem 5', val: '6.45', pct: 64.5 },
            { sem: 'Sem 6', val: '6.67', pct: 66.7 }
        ];

        // Merge any missing 12th/10th school defaults when an older snapshot only had M.Sc. & B.Sc.
        const fullEducation = [...education];
        if (!hasHsc) {
            fullEducation.push({
                degree: 'Higher Secondary (HSC) — Commerce with Mathematics',
                institution: 'Commerce Stream · GSEB',
                period: '2023',
                status: 'COMPLETED',
                mode: 'Higher Secondary (12th)',
                duration: 'Result: 78.41%'
            });
        }
        if (!hasSsc) {
            fullEducation.push({
                degree: 'Secondary School Certificate (SSC)',
                institution: 'Gujarat Secondary Education Board (GSEB)',
                period: '2021',
                status: 'COMPLETED',
                mode: 'Secondary School (10th)',
                duration: 'Result: 67.49%'
            });
        }

        const pursuingList = fullEducation.filter(e => String(e.status || '').toUpperCase() === 'PURSUING');
        const completedList = fullEducation.filter(e => String(e.status || '').toUpperCase() !== 'PURSUING');

        const renderEduItems = (list, startNum) => list.map((edu, i) => {
            const num = String(startNum + i).padStart(2, '0');
            const isPursuing = String(edu.status || '').toUpperCase() === 'PURSUING';
            const isBsc = /b\.?\s*sc|bachelor of science/i.test(edu.degree || '');
            const semSection = isBsc ? `
                <div class="ai-edu-sem-box">
                    <div class="ai-edu-sem-title"><i class="fa-solid fa-chart-simple"></i> Semester Performance (Overall CGPA: ${escapeHtml(s.cgpa || '6.35')})</div>
                    <div class="ai-edu-sem-grid">
                        ${semScores.map(item => `
                            <div class="ai-edu-sem-pill">
                                <span>${item.sem}</span>
                                <strong>${item.val}</strong>
                            </div>
                        `).join('')}
                    </div>
                </div>
            ` : '';

            return `
                <div class="ai-edu-detail-card">
                    <div class="ai-about-item-top">
                        <strong>${num}. ${escapeHtml(edu.degree)}</strong>
                        ${edu.status ? `<span class="ai-about-badge ${isPursuing ? 'pursuing' : 'completed'}">${escapeHtml(edu.status)}</span>` : ''}
                    </div>
                    <div class="ai-about-item-sub"><i class="fa-solid fa-building-columns"></i> ${escapeHtml(edu.institution || '')}</div>
                    <div class="ai-edu-meta-chips">
                        ${edu.period ? `<span><i class="fa-regular fa-calendar"></i> ${escapeHtml(edu.period)}</span>` : ''}
                        ${edu.mode ? `<span><i class="fa-solid fa-book-open"></i> ${escapeHtml(edu.mode)}</span>` : ''}
                        ${edu.duration ? `<span><i class="fa-solid fa-award"></i> ${escapeHtml(edu.duration)}</span>` : ''}
                    </div>
                    ${edu.description ? `<p class="ai-about-item-desc">${escapeHtml(edu.description)}</p>` : ''}
                    ${semSection}
                </div>
            `;
        }).join('');

        const pursuingHtml = pursuingList.length ? `
            <div class="ai-about-section">
                <h6><i class="fa-regular fa-clock"></i> Currently Pursuing (${pursuingList.length})</h6>
                <div class="ai-about-list">
                    ${renderEduItems(pursuingList, 1)}
                </div>
            </div>
        ` : '';

        const completedHtml = completedList.length ? `
            <div class="ai-about-section">
                <h6><i class="fa-solid fa-circle-check"></i> Completed Education &amp; Degrees (${completedList.length})</h6>
                <div class="ai-about-list">
                    ${renderEduItems(completedList, pursuingList.length + 1)}
                </div>
            </div>
        ` : '';

        const html = `
            <div class="ai-about-card ai-edu-card">
                <div class="ai-about-hero">
                    <div class="ai-edu-hero-badge">
                        <i class="fa-solid fa-graduation-cap"></i>
                    </div>
                    <div class="ai-about-identity">
                        <div class="ai-about-name-row">
                            <h4>${escapeHtml(p.name)}'s Education &amp; Qualifications</h4>
                            <span class="ai-about-status"><span class="status-dot"></span> ${pursuingList.length} Pursuing · ${completedList.length} Completed</span>
                        </div>
                        <div class="ai-about-role">M.Sc. IT (Pursuing) · B.Sc. IT (${escapeHtml(s.cgpa || '6.35')} CGPA) · 12th (78.41%) · 10th (67.49%)</div>
                    </div>
                </div>

                <div class="ai-about-stats">
                    <div class="ai-about-stat"><strong>M.Sc. IT</strong><span>Pursuing</span></div>
                    <div class="ai-about-stat"><strong>${escapeHtml(s.cgpa || '6.35')}</strong><span>B.Sc. CGPA</span></div>
                    <div class="ai-about-stat"><strong>78.41%</strong><span>12th HSC</span></div>
                    <div class="ai-about-stat"><strong>67.49%</strong><span>10th SSC</span></div>
                </div>

                ${pursuingHtml}
                ${completedHtml}

                <div class="ai-about-links">
                    <a class="ai-about-link primary" href="#education"><i class="fa-solid fa-graduation-cap"></i> Open Education Timeline</a>
                    <a class="ai-about-link" href="#about"><i class="fa-solid fa-user"></i> About Milan</a>
                    ${p.resumeUrl ? `<a class="ai-about-link" href="${safeHref(p.resumeUrl)}" download><i class="fa-solid fa-file-pdf"></i> Resume</a>` : ''}
                </div>
            </div>
        `;

        const copyText = [
            `${p.name}'s Education & Qualifications (${pursuingList.length} Pursuing, ${completedList.length} Completed)`,
            pursuingList.length ? `Pursuing:\n` + pursuingList.map(e => `- ${e.degree} — ${e.institution} (${[e.period, e.mode, e.duration].filter(Boolean).join(' · ')})`).join('\n') : '',
            completedList.length ? `Completed:\n` + completedList.map(e => `- ${e.degree} — ${e.institution} (${[e.period, e.mode, e.duration].filter(Boolean).join(' · ')})`).join('\n') : '',
            `B.Sc. IT Semester CGPA: ${semScores.map(i => `${i.sem}: ${i.val}`).join(', ')} (Overall: ${s.cgpa || '6.35'})`
        ].filter(Boolean).join('\n\n');

        return { html, copyText };
    }

    function isEducationQuery(text) {
        const q = (text || '').trim().toLowerCase();
        return (
            q === 'education' ||
            q === 'my education' ||
            q === 'all education' ||
            q === 'education details' ||
            q === 'all education details' ||
            q === 'qualifications' ||
            q === 'academic' ||
            q === '4 academic levels' ||
            q === 'academic levels' ||
            q === 'all academic levels' ||
            q === 'academic levels details' ||
            q === '10th and 12th' ||
            q === '10th 12th' ||
            q === 'graduation' ||
            q === 'post graduation' ||
            q === 'graduation details' ||
            q === 'post graduation details' ||
            q === 'graduation and post graduation' ||
            q === 'msc it' ||
            q === 'bsc it' ||
            q === 'degree' ||
            q === 'degrees' ||
            q === 'cgpa' ||
            q === 'show education'
        );
    }

    function buildResumePayload(rawData) {
        const data = rawData || DEFAULT_PORTFOLIO_SNAPSHOT;
        const p = Object.assign({}, DEFAULT_PORTFOLIO_SNAPSHOT.profile, data.profile || {});
        const r = Object.assign({}, DEFAULT_PORTFOLIO_SNAPSHOT.recruiter, data.recruiter || {});
        const s = Object.assign({}, DEFAULT_PORTFOLIO_SNAPSHOT.stats, data.stats || {});
        const experiences = Array.isArray(data.experiences) && data.experiences.length ? data.experiences : DEFAULT_PORTFOLIO_SNAPSHOT.experiences;
        const education = Array.isArray(data.education) && data.education.length ? data.education : DEFAULT_PORTFOLIO_SNAPSHOT.education;
        const projects = Array.isArray(data.projects) && data.projects.length ? data.projects : DEFAULT_PORTFOLIO_SNAPSHOT.projects;
        const certificates = Array.isArray(data.certificates) && data.certificates.length ? data.certificates : DEFAULT_PORTFOLIO_SNAPSHOT.certificates;

        const resumeUrl = safeHref(p.resumeUrl, 'resume/Milankumar_Rathod_Resume.pdf');
        const isDefaultPdf = resumeUrl === 'resume/Milankumar_Rathod_Resume.pdf' || resumeUrl.endsWith('/Milankumar_Rathod_Resume.pdf');
        const isImageResume = resumeUrl.startsWith('data:image/') || /\.(png|jpe?g|webp)$/i.test(resumeUrl);
        const fileName = resumeUrl.startsWith('data:')
            ? 'Milankumar_Rathod_Resume.pdf'
            : (resumeUrl.split('/').pop() || 'Milankumar_Rathod_Resume.pdf');

        const coreSkillsList = r.coreSkills
            ? String(r.coreSkills).split(',').map(x => x.trim()).filter(Boolean)
            : (Array.isArray(data.skills) ? data.skills.map(sk => sk.name) : ['Python', 'Django', 'FastAPI', 'REST APIs', 'SQL', 'SQLite3', 'Git', 'OpenCV']);

        let previewBlockHtml = '';
        if (isImageResume) {
            previewBlockHtml = `
                <div class="ai-resume-preview-wrap">
                    <a href="${resumeUrl}" target="_blank" rel="noopener noreferrer" title="Open full resume">
                        <img class="ai-resume-preview-img" src="${resumeUrl}" alt="${escapeHtml(p.name)} Resume Preview">
                    </a>
                </div>
            `;
        } else if (isDefaultPdf) {
            previewBlockHtml = `
                <div class="ai-resume-preview-wrap">
                    <div class="ai-resume-preview-toolbar">
                        <span><i class="fa-regular fa-eye"></i> Resume Preview</span>
                        <div class="ai-resume-preview-tabs">
                            <button type="button" class="ai-resume-toggle-pdf" data-pdf-url="${resumeUrl}">
                                <i class="fa-solid fa-file-pdf"></i> Load Live PDF Viewer
                            </button>
                        </div>
                    </div>
                    <a class="ai-resume-img-link" href="${resumeUrl}" target="_blank" rel="noopener noreferrer" title="Click to open full PDF">
                        <img class="ai-resume-preview-img" src="resume/Milankumar_Rathod_Resume_page-0001.jpg" alt="${escapeHtml(p.name)} Resume Page 1" onerror="this.parentElement.style.display='none'">
                    </a>
                    <div class="ai-resume-iframe-holder" hidden>
                        <iframe title="Resume PDF Viewer" loading="lazy"></iframe>
                    </div>
                </div>
            `;
        } else {
            previewBlockHtml = `
                <div class="ai-resume-preview-wrap">
                    <div class="ai-resume-iframe-holder">
                        <iframe src="${resumeUrl}#view=FitH" title="Resume PDF Viewer"></iframe>
                    </div>
                </div>
            `;
        }

        const html = `
            <div class="ai-about-card ai-resume-card">
                <div class="ai-about-hero">
                    <div class="ai-resume-hero-badge">
                        <i class="fa-solid fa-file-pdf"></i>
                    </div>
                    <div class="ai-about-identity">
                        <div class="ai-about-name-row">
                            <h4>${escapeHtml(p.name)} — Resume</h4>
                            <span class="ai-about-status"><span class="status-dot"></span> PDF Ready</span>
                        </div>
                        <div class="ai-about-role">${escapeHtml(r.role || `${p.role} · ${p.location}`)}</div>
                    </div>
                </div>

                <!-- File Box + Direct PDF Actions -->
                <div class="ai-resume-file-bar">
                    <div class="ai-resume-file-info">
                        <span class="ai-resume-pdf-tag">PDF</span>
                        <div>
                            <strong>${escapeHtml(fileName)}</strong>
                            <span>Official Resume · ${escapeHtml(p.name)}</span>
                        </div>
                    </div>
                    <div class="ai-resume-file-actions">
                        <a class="ai-about-link primary" href="${resumeUrl}" download="${escapeHtml(fileName)}">
                            <i class="fa-solid fa-download"></i> Download PDF
                        </a>
                        <a class="ai-about-link" href="${resumeUrl}" target="_blank" rel="noopener noreferrer">
                            <i class="fa-solid fa-arrow-up-right-from-square"></i> Open PDF
                        </a>
                    </div>
                </div>

                ${previewBlockHtml}

                <!-- Resume Summary & Key Highlights -->
                <div class="ai-about-bio-box">
                    <div class="ai-about-headline">Professional Summary</div>
                    <p>${escapeHtml(r.summary || p.aboutBio || p.bio)}</p>
                </div>

                <div class="ai-about-stats">
                    <div class="ai-about-stat"><strong>${escapeHtml(s.projects || `${projects.length}+`)}</strong><span>Projects</span></div>
                    <div class="ai-about-stat"><strong>${escapeHtml(s.certificates || `${certificates.length}+`)}</strong><span>Certificates</span></div>
                    <div class="ai-about-stat"><strong>${escapeHtml(s.technologies || '10+')}</strong><span>Skills</span></div>
                    <div class="ai-about-stat"><strong>${escapeHtml(s.cgpa || '6.35')}</strong><span>CGPA</span></div>
                </div>

                <div class="ai-about-section">
                    <h6><i class="fa-solid fa-briefcase"></i> Experience Summary (${experiences.length})</h6>
                    <div class="ai-about-list">
                        ${experiences.map(e => `
                            <div class="ai-about-item">
                                <div class="ai-about-item-top">
                                    <strong>${escapeHtml(e.role)}</strong>
                                    <span class="ai-about-badge">${escapeHtml(e.period || '')}</span>
                                </div>
                                <div class="ai-about-item-sub">${escapeHtml(e.company || '')}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="ai-about-section">
                    <h6><i class="fa-solid fa-graduation-cap"></i> Education Summary (${education.length})</h6>
                    <div class="ai-about-list">
                        ${education.map(ed => `
                            <div class="ai-about-item">
                                <div class="ai-about-item-top">
                                    <strong>${escapeHtml(ed.degree)}</strong>
                                    ${ed.status ? `<span class="ai-about-badge ${String(ed.status).toUpperCase() === 'PURSUING' ? 'pursuing' : 'completed'}">${escapeHtml(ed.status)}</span>` : ''}
                                </div>
                                <div class="ai-about-item-sub">${escapeHtml(ed.institution || '')}${ed.duration ? ` · ${escapeHtml(ed.duration)}` : ''}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="ai-about-section">
                    <h6><i class="fa-solid fa-code"></i> Core Resume Skills</h6>
                    <div class="ai-about-chips">
                        ${coreSkillsList.map(sk => `<span class="ai-about-chip">${escapeHtml(sk)}</span>`).join('')}
                    </div>
                </div>

                <div class="ai-about-links">
                    <a class="ai-about-link primary" href="${resumeUrl}" download="${escapeHtml(fileName)}"><i class="fa-solid fa-file-arrow-down"></i> Download Resume PDF</a>
                    <a class="ai-about-link" href="mailto:${escapeHtml(p.email)}"><i class="fa-solid fa-envelope"></i> Email Milan</a>
                    <a class="ai-about-link" href="#contact"><i class="fa-solid fa-paper-plane"></i> Contact Form</a>
                </div>
            </div>
        `;

        const copyText = [
            `${p.name} — Official Resume (${fileName})`,
            `Download / View: ${resumeUrl}`,
            `Role: ${r.role || p.role}`,
            `Summary: ${r.summary || p.aboutBio}`,
            `Experience:\n` + experiences.map(e => `- ${e.role} @ ${e.company} (${e.period})`).join('\n'),
            `Education:\n` + education.map(ed => `- ${ed.degree} — ${ed.institution} (${ed.period}${ed.duration ? `, ${ed.duration}` : ''})`).join('\n'),
            `Core Skills: ${coreSkillsList.join(', ')}`,
            `Contact: ${p.email} | ${p.phone}`
        ].filter(Boolean).join('\n\n');

        return { html, copyText };
    }

    function isResumeQuery(text) {
        const q = (text || '').trim().toLowerCase();
        return (
            q === 'resume' ||
            q === 'my resume' ||
            q === 'show resume' ||
            q === 'resume details' ||
            q === 'resume pdf' ||
            q === 'download resume' ||
            q === 'cv' ||
            q === 'my cv' ||
            q === 'view resume'
        );
    }

    function buildCareerGoalsPayload(rawData) {
        const data = rawData || DEFAULT_PORTFOLIO_SNAPSHOT;
        const p = Object.assign({}, DEFAULT_PORTFOLIO_SNAPSHOT.profile, data.profile || {});
        const r = Object.assign({}, DEFAULT_PORTFOLIO_SNAPSHOT.recruiter, data.recruiter || {});
        const skills = Array.isArray(data.skills) && data.skills.length ? data.skills : DEFAULT_PORTFOLIO_SNAPSHOT.skills;
        const resumeUrl = safeHref(p.resumeUrl, 'resume/Milankumar_Rathod_Resume.pdf');

        const coreSkillsList = r.coreSkills
            ? String(r.coreSkills).split(',').map(x => x.trim()).filter(Boolean)
            : skills.map(sk => sk.name);

        const roadmap = [
            {
                step: 'Immediate Goal · 2026',
                badge: 'Active',
                badgeClass: 'completed',
                title: 'Production Python & Django Backend Engineering',
                desc: 'Contribute to production teams building scalable REST APIs, database-backed web platforms, and clean backend architectures using Python, Django, FastAPI, and MySQL/SQLite3.'
            },
            {
                step: 'Near-Term Focus',
                badge: 'Growing',
                badgeClass: '',
                title: 'AI, LLM / RAG Systems & Computer Vision',
                desc: 'Expand practical AI engineering skills across Retrieval-Augmented Generation (RAG), OpenCV computer vision pipelines, and automated intelligent workflows.'
            },
            {
                step: 'Long-Term Vision',
                badge: 'Vision',
                badgeClass: 'pursuing',
                title: 'Full-Cycle Software & AI Systems Architect',
                desc: 'Complete M.Sc. IT while growing into a senior engineer capable of designing end-to-end backend infrastructure, data pipelines, and AI-powered products.'
            }
        ];

        const html = `
            <div class="ai-about-card ai-goals-card">
                <div class="ai-about-hero">
                    <div class="ai-goals-hero-badge">
                        <i class="fa-solid fa-bullseye"></i>
                    </div>
                    <div class="ai-about-identity">
                        <div class="ai-about-name-row">
                            <h4>${escapeHtml(p.name)}'s Career Goals</h4>
                            <span class="ai-about-status"><span class="status-dot"></span> Open to Opportunities</span>
                        </div>
                        <div class="ai-about-role">Python Backend · Django / FastAPI · AI & Data Engineering</div>
                    </div>
                </div>

                <div class="ai-about-bio-box">
                    <div class="ai-about-headline">Mission & Career Direction</div>
                    <p>${escapeHtml(r.summary || 'Specialized in Python backend, Django, and REST APIs. Building production-ready software solutions with clean architecture.')}</p>
                    <p>Currently seeking opportunities to apply technical skills on real-world software products, collaborate with strong engineering teams, and grow continuously as a software developer.</p>
                </div>

                <div class="ai-goals-grid">
                    <div class="ai-goal-pill">
                        <span>Target Roles</span>
                        <strong>Python / Django / AI Dev</strong>
                    </div>
                    <div class="ai-goal-pill">
                        <span>Work Preference</span>
                        <strong>On-Site · Hybrid · Remote</strong>
                    </div>
                    <div class="ai-goal-pill">
                        <span>Target Cities</span>
                        <strong>${escapeHtml(p.location || 'Ahmedabad, Rajkot & All Gujarat')}</strong>
                    </div>
                    <div class="ai-goal-pill">
                        <span>Current Track</span>
                        <strong>M.Sc. IT · Seeking Gujarat Roles</strong>
                    </div>
                </div>

                <div class="ai-about-section">
                    <h6><i class="fa-solid fa-route"></i> Career Growth Roadmap</h6>
                    <div class="ai-about-list">
                        ${roadmap.map(item => `
                            <div class="ai-about-item">
                                <div class="ai-about-item-top">
                                    <strong>${escapeHtml(item.title)}</strong>
                                    <span class="ai-about-badge ${item.badgeClass}">${escapeHtml(item.step)}</span>
                                </div>
                                <p class="ai-about-item-desc">${escapeHtml(item.desc)}</p>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="ai-about-section">
                    <h6><i class="fa-solid fa-layer-group"></i> Key Skills Ready to Contribute</h6>
                    <div class="ai-about-chips">
                        ${coreSkillsList.map(sk => `<span class="ai-about-chip">${escapeHtml(sk)}</span>`).join('')}
                    </div>
                </div>

                <div class="ai-about-links">
                    <a class="ai-about-link primary" href="#contact"><i class="fa-solid fa-paper-plane"></i> Hire / Contact Milan</a>
                    <a class="ai-about-link" href="${resumeUrl}" download><i class="fa-solid fa-file-pdf"></i> Resume</a>
                    ${p.linkedin ? `<a class="ai-about-link" href="${safeHref(p.linkedin)}" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-linkedin"></i> LinkedIn</a>` : ''}
                    ${p.email ? `<a class="ai-about-link" href="mailto:${escapeHtml(p.email)}"><i class="fa-solid fa-envelope"></i> Email</a>` : ''}
                </div>
            </div>
        `;

        const copyText = [
            `${p.name}'s Career Goals & Roadmap`,
            `Target Roles: Python Developer, Django Backend Engineer, FastAPI / REST API Developer, AI/ML Engineer`,
            `Location & Mode: ${p.location} (On-Site, Hybrid, or Remote)`,
            `Roadmap:\n` + roadmap.map(item => `- [${item.step}] ${item.title}: ${item.desc}`).join('\n'),
            `Core Skills: ${coreSkillsList.join(', ')}`,
            `Contact: ${p.email} | LinkedIn: ${p.linkedin}`
        ].filter(Boolean).join('\n\n');

        return { html, copyText };
    }

    function isCareerGoalsQuery(text) {
        const q = (text || '').trim().toLowerCase();
        return (
            q === 'career goals' ||
            q === 'career goal' ||
            q === 'my career goals' ||
            q === 'goals' ||
            q === 'career' ||
            q === 'career objectives' ||
            q === 'career roadmap' ||
            q === 'future goals' ||
            q === 'show career goals'
        );
    }

    function getDynamicResponse(message, data) {
        const d = data || DEFAULT_PORTFOLIO_SNAPSHOT;
        const p = Object.assign({}, DEFAULT_PORTFOLIO_SNAPSHOT.profile, d.profile || {});
        const skills = Array.isArray(d.skills) && d.skills.length ? d.skills : DEFAULT_PORTFOLIO_SNAPSHOT.skills;
        const projects = Array.isArray(d.projects) ? d.projects : [];
        const certificates = Array.isArray(d.certificates) ? d.certificates : [];
        const education = Array.isArray(d.education) && d.education.length ? d.education : DEFAULT_PORTFOLIO_SNAPSHOT.education;
        const q = (message || '').toLowerCase();

        if (q.includes('skill')) {
            const list = skills.map(sk => `- ${sk.name} (${sk.level})`).join('\n');
            return `### Technical Skills & Core Stack\n**Backend & Python:** Python, Django, FastAPI, REST APIs\n\n${list}\n\nExplore more in the [Skills](#skills) section.`;
        }
        if (q.includes('ai journey')) {
            return `### Milan's AI Journey\nMilan combines Python backend engineering with practical AI & Computer Vision—building systems like the **Face Recognition Attendance System** (OpenCV + Django REST API), **AI Portfolio Assistant**, and **Textbook RAG Assistant** (LLM & semantic search).`;
        }
        if (q.includes('data analytics')) {
            return `### Data Analytics & Databases\nStrong experience with **SQL, SQLite3, MySQL, Pandas, and NumPy** for relational schema design, data cleaning, query optimization, and turning operational records into actionable insights.`;
        }
        if (q.includes('show projects')) {
            const list = projects.map(pr => `- **${pr.title}**: ${pr.description}${pr.liveUrl ? ` ([Live Demo](${pr.liveUrl}))` : ''}`).join('\n');
            return `### Featured Projects (${projects.length})\n${list || 'Explore all featured projects directly below!'}\n\nJump to the [Projects Section](#projects).`;
        }
        if (q.includes('project')) {
            const list = projects.map(pr => `- **${pr.title}** (${(pr.technologies || []).join(', ')})`).join('\n');
            return `### Projects (${projects.length})\n${list}\n\nClick [View Projects Section](#projects) to see full details and live demos.`;
        }
        if (q.includes('certificate')) {
            const list = certificates.map(c => `- **${c.title}** — ${c.issuer}`).join('\n');
            return `### Certifications & Achievements (${certificates.length || '10+'})\n${list || '10+ verified certifications from Claude Academy, NASSCOM, Udemy, Microsoft, Tata, and Unstop.'}\n\nView all badges in [Certificates](#certificates).`;
        }
        if (q.includes('education')) {
            const list = education.map(e => `- **${e.degree}** — ${e.institution} (${e.period}${e.duration ? `, ${e.duration}` : ''})`).join('\n');
            return `### Education & Qualifications\n${list}\n\nSee full academic background in [Education](#education).`;
        }
        if (q.includes('resume')) {
            return `### Official Resume\nYou can view or download Milan's latest resume directly:\n- [Download Resume PDF](${p.resumeUrl || 'resume/Milankumar_Rathod_Resume.pdf'})\n- Or jump to the [About & Resume](#about) section.`;
        }
        if (q.includes('career goals')) {
            return `### Career Goals\nHaving completed his Python Developer Internship at **Nityam Webtech**, Milan is actively seeking full-time opportunities as a **Python Developer, Django Backend Engineer, or AI/ML Developer** in **Ahmedabad, Rajkot, and all other cities across Gujarat** (or remote).`;
        }
        if (q.includes('gujarat opportunities')) {
            return `### Opportunities in Ahmedabad, Rajkot & All Gujarat\n${p.name} has completed his Nityam Webtech internship and is actively looking for Python / Django / AI Developer roles across **Ahmedabad, Rajkot, Gandhinagar, Vadodara, Surat, Junagadh, and all cities in Gujarat** (on-site, hybrid, or remote). Reach out via [Contact Section](#contact) or email **${p.email}**.`;
        }
        if (q.includes('gujarat')) {
            return `Having completed his Python Developer Internship at Nityam Webtech, Milan is actively seeking Python, Django & AI roles in **Ahmedabad, Rajkot, and across all cities in Gujarat** (on-site, hybrid, or remote).`;
        }
        if (q.includes('instagram')) {
            return `Milan's Instagram account is [@milan._.07xt](${p.instagram || 'https://www.instagram.com/milan._.07xt/'}).`;
        }
        if (q.includes('contact') || q.includes('email') || q.includes('phone')) {
            return `### Connect with ${p.name}\n- **Email**: [${p.email}](mailto:${p.email})\n- **WhatsApp**: [${p.phone}](https://wa.me/${(p.phone || '').replace(/\D/g, '')})\n- **GitHub**: [Milan07xt](${p.github})\n- **LinkedIn**: [milan-rathod07](${p.linkedin})\n- **Instagram**: [@milan._.07xt](${p.instagram})`;
        }

        return null;
    }

    const RICH_CARD_ROUTES = [
        { match: isAboutMilanQuery, build: buildAboutMilanPayload },
        { match: isSkillsQuery, build: buildSkillsPayload },
        { match: isDataAnalyticsQuery, build: buildDataAnalyticsPayload },
        { match: isProjectsQuery, build: buildProjectsPayload },
        { match: isCertificatesQuery, build: buildCertificatesPayload },
        { match: isEducationQuery, build: buildEducationPayload },
        { match: isResumeQuery, build: buildResumePayload },
        { match: isCareerGoalsQuery, build: buildCareerGoalsPayload }
    ];

    let pendingAttachment = null;
    const attachmentPreviewEl = document.getElementById('chat-attachment-preview');
    const chatFileInput = document.getElementById('chat-file-input');

    const formatFileSize = (bytes) => {
        if (!Number.isFinite(bytes) || bytes < 1024) return `${bytes || 0} B`;
        if (bytes < 1048576) return `${(bytes / 1024).toFixed(1)} KB`;
        return `${(bytes / 1048576).toFixed(1)} MB`;
    };

    const clearPendingAttachment = () => {
        pendingAttachment = null;
        if (chatFileInput) chatFileInput.value = '';
        if (attachmentPreviewEl) {
            attachmentPreviewEl.innerHTML = '';
            attachmentPreviewEl.hidden = true;
        }
    };

    const renderAttachmentPreview = () => {
        if (!attachmentPreviewEl) return;
        if (!pendingAttachment) {
            attachmentPreviewEl.innerHTML = '';
            attachmentPreviewEl.hidden = true;
            return;
        }
        attachmentPreviewEl.hidden = false;
        attachmentPreviewEl.innerHTML = `
            <div class="attach-chip">
                <i class="fa-solid fa-file-lines"></i>
                <span class="attach-chip-name">${escapeHtml(pendingAttachment.name)}</span>
                <span class="attach-chip-size">${escapeHtml(pendingAttachment.sizeLabel)}</span>
                <button type="button" class="attach-chip-remove" aria-label="Remove attachment"><i class="fa-solid fa-xmark"></i></button>
            </div>
        `;
        const removeBtn = attachmentPreviewEl.querySelector('.attach-chip-remove');
        if (removeBtn) removeBtn.addEventListener('click', clearPendingAttachment);
    };

    // Send Message
    const sendMessage = async (rawMessage) => {
        const cleanText = String(rawMessage || '').trim();
        const activeAttachment = pendingAttachment;
        if (!cleanText && !activeAttachment) return;

        const displayMessage = activeAttachment
            ? `${cleanText ? `${cleanText}\n` : ''}📎 Attached: ${activeAttachment.name} (${activeAttachment.sizeLabel})`
            : cleanText;

        const apiPayload = activeAttachment
            ? `${cleanText || 'Please review this attached file.'}\n\n[Attached File: ${activeAttachment.name} (${activeAttachment.type || 'file'}, ${activeAttachment.sizeLabel})${activeAttachment.textSnippet ? `\nContent:\n${activeAttachment.textSnippet}` : ''}]`
            : cleanText;

        // Add user message to UI
        appendMessage(displayMessage, 'user');
        chatInput.value = '';
        clearPendingAttachment();

        // Show typing indicator
        const typingId = showTypingIndicator();

        // Direct rich card render for portfolio sidebar & structured queries
        const matchedRoute = cleanText ? RICH_CARD_ROUTES.find(route => route.match(cleanText)) : null;
        if (matchedRoute) {
            const liveData = await getLivePortfolioData();
            const payload = matchedRoute.build(liveData);
            setTimeout(() => {
                removeTypingIndicator(typingId);
                appendMessage(payload.copyText, 'ai', payload.html);
            }, 260);
            return;
        }

        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: apiPayload })
            });

            if (!response.ok) {
                throw new Error("API Offline");
            }

            const data = await response.json();
            if (!data || !data.answer || data.answer.trim().startsWith('⚠️')) {
                throw new Error("AI Fallback Triggered");
            }

            removeTypingIndicator(typingId);
            appendMessage(data.answer, 'ai');
            
        } catch (error) {
            console.warn('API Error, using live portfolio fallback:', error);
            const liveData = await getLivePortfolioData();
            const dynamicAnswer = cleanText ? getDynamicResponse(cleanText, liveData) : null;
            const attachAck = activeAttachment
                ? `Received **${activeAttachment.name}** (${activeAttachment.sizeLabel}). Live AI file analysis is currently offline on static hosting — share this file directly with Milan via [Contact Section](#contact) or **${liveData.profile?.email || 'rathodmilan216@gmail.com'}**!`
                : null;
            const fallbackText = dynamicAnswer || attachAck || "I'm currently running in quick portfolio mode. Click **About Milan**, **Projects**, **Skills**, or [Contact Milan](#contact) directly for full details!";
            
            setTimeout(() => {
                removeTypingIndicator(typingId);
                appendMessage(fallbackText, 'ai');
            }, 350);
        }
    };

    // Events for sending
    chatSend.addEventListener('click', () => sendMessage(chatInput.value));
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage(chatInput.value);
        }
    });

    // Sidebar & Quick Actions
    const handleQueryClick = (e) => {
        const action = e.currentTarget.getAttribute('data-action');
        if (action === 'admin-contact') {
            openAdminContactPopup();
            return;
        }
        const query = e.currentTarget.getAttribute('data-query');
        if(!query) return;
        
        // Remove active class from all sidebar items
        sidebarItems.forEach(item => item.classList.remove('active'));
        if (e.currentTarget.classList.contains('sidebar-item')) {
            e.currentTarget.classList.add('active');
        }

        sendMessage(query);
    };

    quickActions.forEach(btn => btn.addEventListener('click', handleQueryClick));
    sidebarItems.forEach(btn => btn.addEventListener('click', handleQueryClick));

    // Input Action Icons (Attachment, Microphone, Smart Prompt Magic)
    const attachBtn = document.getElementById('btn-attach');
    const micBtn = document.getElementById('btn-mic');
    const magicBtn = document.getElementById('btn-magic');

    if (attachBtn && chatFileInput) {
        attachBtn.addEventListener('click', () => {
            chatFileInput.click();
        });
        chatFileInput.addEventListener('change', () => {
            const file = chatFileInput.files && chatFileInput.files[0];
            if (!file) return;
            if (file.size > 10 * 1024 * 1024) {
                showToast('Please select a file smaller than 10 MB.');
                clearPendingAttachment();
                return;
            }
            const nextAttachment = {
                name: file.name,
                type: file.type,
                sizeLabel: formatFileSize(file.size),
                textSnippet: ''
            };
            const isTextReadable = /\.(txt|md|json|csv|py|js|html|css)$/i.test(file.name) || (file.type && file.type.startsWith('text/'));
            if (isTextReadable && file.size <= 256 * 1024) {
                const reader = new FileReader();
                reader.onload = () => {
                    nextAttachment.textSnippet = String(reader.result || '').slice(0, 4000);
                    pendingAttachment = nextAttachment;
                    renderAttachmentPreview();
                    showToast(`Attached ${file.name}`);
                    chatInput.focus();
                };
                reader.readAsText(file);
            } else {
                pendingAttachment = nextAttachment;
                renderAttachmentPreview();
                showToast(`Attached ${file.name}`);
                chatInput.focus();
            }
        });
    }

    if (micBtn) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        let recognition = null;
        let isListening = false;

        micBtn.addEventListener('click', () => {
            if (!SpeechRecognition) {
                showToast('Voice input is not supported in this browser — type your message below.');
                chatInput.focus();
                return;
            }
            if (isListening && recognition) {
                recognition.stop();
                return;
            }
            recognition = new SpeechRecognition();
            recognition.lang = 'en-IN';
            recognition.interimResults = true;
            recognition.maxAlternatives = 1;

            recognition.onstart = () => {
                isListening = true;
                micBtn.classList.add('is-listening');
                chatInput.placeholder = 'Listening... speak now';
            };
            recognition.onresult = (event) => {
                const transcript = Array.from(event.results)
                    .map(res => res[0].transcript)
                    .join(' ')
                    .trim();
                chatInput.value = transcript;
            };
            recognition.onerror = () => {
                isListening = false;
                micBtn.classList.remove('is-listening');
                chatInput.placeholder = 'Ask Milan AI anything...';
                showToast('Microphone unavailable — please type your question.');
            };
            recognition.onend = () => {
                isListening = false;
                micBtn.classList.remove('is-listening');
                chatInput.placeholder = 'Ask Milan AI anything...';
                chatInput.focus();
            };
            recognition.start();
        });
    }

    if (magicBtn) {
        const smartPrompts = [
            "Tell me about Milan's Python, Django & FastAPI projects",
            "What are Milan's M.Sc. IT & B.Sc. IT education details?",
            "Show Milan's verified certificates and skills",
            "Is Milan available for roles in Ahmedabad or Rajkot?"
        ];
        let promptIdx = 0;
        magicBtn.addEventListener('click', () => {
            chatInput.value = smartPrompts[promptIdx % smartPrompts.length];
            promptIdx++;
            chatInput.focus();
            showToast('Prompt suggested — press Send!');
        });
    }

    // Helpers
    function showToast(message) {
        let toast = document.querySelector('.ai-toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.className = 'ai-toast';
            chatWindow.appendChild(toast);
        }
        toast.innerText = message;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 2500);
    }
    function appendMessage(text, sender, customHtml = null) {
        const msgWrapper = document.createElement('div');
        msgWrapper.className = `message-wrapper ${sender}`;
        
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${sender}`;
        
        if (sender === 'ai') {
            const iconWrap = document.createElement('div');
            iconWrap.className = 'msg-icon';
            iconWrap.innerHTML = '<i class="fa-solid fa-robot"></i>';
            msgWrapper.appendChild(iconWrap);
        }

        if (customHtml) {
            msgDiv.classList.add('rich-card-msg');
            msgDiv.innerHTML = customHtml;
        } else {
            // Advanced markdown parsing for structured responses
            let formattedText = escapeHtml(text)
                // Parse custom skill groups e.g. "Python Development:" or "### Python Development"
                .replace(/#{1,3}\s+(.*)/g, '<h5>$1</h5>')
                // Parse bold
                .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                // Parse links (keep internal #section links on same page)
                .replace(/\[(.*?)\]\((.*?)\)/g, (_, label, href) => {
                    const cleanHref = safeHref(href, '#');
                    const isExternal = cleanHref.startsWith('http://') || cleanHref.startsWith('https://');
                    return `<a href="${cleanHref}"${isExternal ? ' target="_blank" rel="noopener noreferrer"' : ''}>${label}</a>`;
                })
                // Parse list items with chips format
                .replace(/^-\s+([^\n]+)/gm, '<span class="skill-chip-inline">$1</span>');
            
            // Clean up breaks
            formattedText = formattedText.replace(/\n\n/g, '<div class="msg-break"></div>');
            formattedText = formattedText.replace(/\n/g, '<br>');
            formattedText = formattedText.replace(/(<\/h5>|<div class="msg-break"><\/div>|<\/span>)\s*<br>/g, '$1');

            msgDiv.innerHTML = formattedText;
        }

        // Smooth scroll for internal #section links inside chat messages
        msgDiv.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                const targetId = anchor.getAttribute('href');
                if (targetId && targetId.length > 1) {
                    const targetEl = document.querySelector(targetId);
                    if (targetEl) {
                        e.preventDefault();
                        chatWindow.classList.remove('open');
                        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                }
            });
        });

        // Toggle inline PDF viewer inside Resume card
        msgDiv.querySelectorAll('.ai-resume-toggle-pdf').forEach(toggleBtn => {
            toggleBtn.addEventListener('click', () => {
                const wrap = toggleBtn.closest('.ai-resume-preview-wrap');
                if (!wrap) return;
                const imgLink = wrap.querySelector('.ai-resume-img-link');
                const holder = wrap.querySelector('.ai-resume-iframe-holder');
                const iframe = holder ? holder.querySelector('iframe') : null;
                if (!holder || !iframe) return;

                const showingPdf = !holder.hidden;
                if (showingPdf) {
                    holder.hidden = true;
                    if (imgLink) imgLink.hidden = false;
                    toggleBtn.innerHTML = '<i class="fa-solid fa-file-pdf"></i> Load Live PDF Viewer';
                } else {
                    if (!iframe.src) {
                        iframe.src = `${toggleBtn.dataset.pdfUrl}#view=FitH`;
                    }
                    holder.hidden = false;
                    if (imgLink) imgLink.hidden = true;
                    toggleBtn.innerHTML = '<i class="fa-regular fa-image"></i> Show Image Preview';
                }
            });
        });
        
        if (sender === 'ai') {
            // Add action icons at bottom of AI response
            const msgActions = document.createElement('div');
            msgActions.className = 'msg-actions';
            msgActions.innerHTML = `
                <button type="button" class="action-thumb-up" title="Helpful" aria-label="Helpful"><i class="fa-regular fa-thumbs-up"></i></button>
                <button type="button" class="action-thumb-down" title="Not helpful" aria-label="Not helpful"><i class="fa-regular fa-thumbs-down"></i></button>
                <button type="button" class="action-copy" title="Copy answer" aria-label="Copy answer"><i class="fa-regular fa-copy"></i></button>
                <div class="msg-share-wrap">
                    <button type="button" class="action-share" title="Share" aria-label="Share response"><i class="fa-solid fa-share-nodes"></i></button>
                    <div class="msg-share-menu" hidden>
                        <button type="button" class="share-opt share-copy-link"><i class="fa-regular fa-copy"></i> Copy Link &amp; Summary</button>
                        <a class="share-opt share-wa" href="https://wa.me/?text=${encodeURIComponent(`${text.slice(0, 220)} — ${window.location.href.split('#')[0]}`)}" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-whatsapp"></i> Share on WhatsApp</a>
                        <a class="share-opt share-li" href="https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href.split('#')[0])}" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-linkedin-in"></i> Share on LinkedIn</a>
                        <a class="share-opt share-mail" href="mailto:?subject=${encodeURIComponent('Milan Rathod — Portfolio Highlight')}&body=${encodeURIComponent(`${text.slice(0, 400)}\n\nView portfolio: ${window.location.href.split('#')[0]}`)}"><i class="fa-solid fa-envelope"></i> Share via Email</a>
                    </div>
                </div>
            `;
            msgDiv.appendChild(msgActions);

            // Wire up action buttons
            const copyBtn = msgActions.querySelector('.action-copy');
            copyBtn.addEventListener('click', async () => {
                const ok = await copyTextSafe(text);
                if (ok) {
                    copyBtn.innerHTML = '<i class="fa-solid fa-check"></i>';
                    showToast('Response copied!');
                    setTimeout(() => copyBtn.innerHTML = '<i class="fa-regular fa-copy"></i>', 2000);
                }
            });

            const upBtn = msgActions.querySelector('.action-thumb-up');
            const downBtn = msgActions.querySelector('.action-thumb-down');
            upBtn.addEventListener('click', () => {
                const active = upBtn.classList.toggle('is-active');
                upBtn.innerHTML = active
                    ? '<i class="fa-solid fa-thumbs-up"></i>'
                    : '<i class="fa-regular fa-thumbs-up"></i>';
                if (active) {
                    downBtn.classList.remove('is-active');
                    downBtn.innerHTML = '<i class="fa-regular fa-thumbs-down"></i>';
                    showToast('Thanks for your feedback!');
                }
            });

            downBtn.addEventListener('click', () => {
                const active = downBtn.classList.toggle('is-active');
                downBtn.innerHTML = active
                    ? '<i class="fa-solid fa-thumbs-down"></i>'
                    : '<i class="fa-regular fa-thumbs-down"></i>';
                if (active) {
                    upBtn.classList.remove('is-active');
                    upBtn.innerHTML = '<i class="fa-regular fa-thumbs-up"></i>';
                    showToast('Feedback noted — ask a follow-up anytime!');
                }
            });

            const shareBtn = msgActions.querySelector('.action-share');
            const shareMenu = msgActions.querySelector('.msg-share-menu');
            const shareCopyOpt = msgActions.querySelector('.share-copy-link');

            shareBtn.addEventListener('click', async (e) => {
                e.stopPropagation();
                document.querySelectorAll('.msg-share-menu').forEach(menu => {
                    if (menu !== shareMenu) menu.hidden = true;
                });
                if (navigator.share) {
                    try {
                        await navigator.share({
                            title: 'Milan Rathod — Portfolio Highlight',
                            text: text.slice(0, 260),
                            url: window.location.href.split('#')[0]
                        });
                        showToast('Shared!');
                        return;
                    } catch (err) {
                        if (err && err.name === 'AbortError') return;
                    }
                }
                shareMenu.hidden = !shareMenu.hidden;
                shareBtn.classList.toggle('is-active', !shareMenu.hidden);
            });

            if (shareCopyOpt) {
                shareCopyOpt.addEventListener('click', async () => {
                    const snippet = `${text.slice(0, 300)}\n${window.location.href.split('#')[0]}`;
                    const ok = await copyTextSafe(snippet);
                    shareMenu.hidden = true;
                    shareBtn.classList.remove('is-active');
                    if (ok) {
                        shareBtn.innerHTML = '<i class="fa-solid fa-check"></i>';
                        showToast('Summary & link copied to clipboard!');
                        setTimeout(() => shareBtn.innerHTML = '<i class="fa-solid fa-share-nodes"></i>', 2000);
                    }
                });
            }

            shareMenu.querySelectorAll('a.share-opt').forEach(link => {
                link.addEventListener('click', () => {
                    shareMenu.hidden = true;
                    shareBtn.classList.remove('is-active');
                });
            });
        }
        
        if (sender === 'user') {
            const timeDiv = document.createElement('div');
            timeDiv.className = 'msg-time user-time';
            timeDiv.innerText = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            msgDiv.appendChild(timeDiv);
            const ticks = document.createElement('span');
            ticks.className = 'msg-ticks';
            ticks.innerHTML = '<i class="fa-solid fa-check-double"></i>';
            timeDiv.appendChild(ticks);
        } else {
            const timeDiv = document.createElement('div');
            timeDiv.className = 'msg-time ai-time';
            timeDiv.innerText = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            msgDiv.appendChild(timeDiv);
        }

        msgWrapper.appendChild(msgDiv);
        chatBody.appendChild(msgWrapper);
        if (customHtml) {
            msgWrapper.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
            chatBody.scrollTop = chatBody.scrollHeight;
        }
    }

    function showTypingIndicator() {
        const id = 'typing-' + Date.now();
        const indicator = document.createElement('div');
        indicator.className = 'typing-indicator';
        indicator.id = id;
        indicator.innerHTML = '<div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>';
        chatBody.appendChild(indicator);
        chatBody.scrollTop = chatBody.scrollHeight;
        return id;
    }

    function removeTypingIndicator(id) {
        const el = document.getElementById(id);
        if (el) el.remove();
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAIAgent);
} else {
    initAIAgent();
}
