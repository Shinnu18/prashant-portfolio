document.addEventListener('DOMContentLoaded', () => {

    // 1. Mobile Menu Toggle
    const menuBtn = document.querySelector('.menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-links li a');

    if (menuBtn && navLinks) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = menuBtn.querySelector('i');
            if (icon) {
                if (navLinks.classList.contains('active')) {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-times');
                } else {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        });

        navItems.forEach(item => {
            item.addEventListener('click', () => {
                navLinks.classList.remove('active');
                const icon = menuBtn.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            });
        });
    }

    // 2. Sticky Navbar & Active Link Update on Scroll
    const header = document.getElementById('header');
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        // Sticky Header
        if (header) {
            if (window.scrollY > 50) {
                header.classList.add('sticky');
            } else {
                header.classList.remove('sticky');
            }
        }

        // Active Link
        let current = '';
        const scrollY = window.scrollY;
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(li => {
            li.classList.remove('active');
            if (li.getAttribute('href').substring(1) === current) {
                li.classList.add('active');
            }
        });
    });

    // 3. Typed.js Initialization
    if (typeof Typed !== 'undefined') {
        const typed = new Typed('.typing', {
            strings: [
                'AI Learner',
                'Generative AI Enthusiast',
                'Web Developer',
                'Data Science Student'
            ],
            typeSpeed: 50,
            backSpeed: 30,
            backDelay: 1500,
            loop: true
        });
    }

    // 4. Particles.js Initialization
    if (typeof particlesJS !== 'undefined') {
        particlesJS('particles-js', {
            "particles": {
                "number": {
                    "value": 60,
                    "density": {
                        "enable": true,
                        "value_area": 800
                    }
                },
                "color": {
                    "value": ["#00f3ff", "#9d00ff"]
                },
                "shape": {
                    "type": "circle",
                    "stroke": {
                        "width": 0,
                        "color": "#000000"
                    }
                },
                "opacity": {
                    "value": 0.5,
                    "random": true,
                    "anim": {
                        "enable": true,
                        "speed": 1,
                        "opacity_min": 0.1,
                        "sync": false
                    }
                },
                "size": {
                    "value": 3,
                    "random": true,
                    "anim": {
                        "enable": false,
                        "speed": 40,
                        "size_min": 0.1,
                        "sync": false
                    }
                },
                "line_linked": {
                    "enable": true,
                    "distance": 150,
                    "color": "#00f3ff",
                    "opacity": 0.2,
                    "width": 1
                },
                "move": {
                    "enable": true,
                    "speed": 2,
                    "direction": "none",
                    "random": false,
                    "straight": false,
                    "out_mode": "out",
                    "bounce": false,
                    "attract": {
                        "enable": false,
                        "rotateX": 600,
                        "rotateY": 1200
                    }
                }
            },
            "interactivity": {
                "detect_on": "canvas",
                "events": {
                    "onhover": {
                        "enable": true,
                        "mode": "grab"
                    },
                    "onclick": {
                        "enable": true,
                        "mode": "push"
                    },
                    "resize": true
                },
                "modes": {
                    "grab": {
                        "distance": 140,
                        "line_linked": {
                            "opacity": 0.8
                        }
                    },
                    "push": {
                        "particles_nb": 4
                    }
                }
            },
            "retina_detect": true
        });
    }

    // 5. ScrollReveal Initialization
    if (typeof ScrollReveal !== 'undefined') {
        const sr = ScrollReveal({
            distance: '60px',
            duration: 2000,
            delay: 200,
            reset: false // Animation only happens once
        });

        sr.reveal('.reveal-up', { origin: 'bottom', interval: 100 });
        sr.reveal('.reveal-left', { origin: 'left', interval: 100 });
        sr.reveal('.reveal-right', { origin: 'right', interval: 100 });
    }

    // 6. Skill Bar Animation on Scroll
    const skillBars = document.querySelectorAll('.skill-progress');
    const skillsSection = document.getElementById('skills');

    const showSkills = () => {
        if (!skillsSection) return;
        const sectionPos = skillsSection.getBoundingClientRect().top;
        const screenPos = window.innerHeight / 1.2;

        if (sectionPos < screenPos) {
            skillBars.forEach(bar => {
                const width = bar.getAttribute('data-width');
                bar.style.width = width;
            });
            // Remove listener once animated to prevent resetting
            window.removeEventListener('scroll', showSkills);
        }
    };

    window.addEventListener('scroll', showSkills);
    showSkills(); // Trigger once on load in case it's already in view

    // 7. Contact Form Submit (Prevent default for UI purposes)
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button');
            const originalText = btn.innerHTML;

            btn.innerHTML = '<span>Sending...</span> <i class="fas fa-spinner fa-spin"></i>';
            btn.style.opacity = '0.8';

            // Simulate API call
            setTimeout(() => {
                btn.innerHTML = '<span>Message Sent!</span> <i class="fas fa-check"></i>';
                btn.style.background = '#00ff88';
                btn.style.borderColor = '#00ff88';
                btn.style.color = '#000';
                contactForm.reset();

                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.style.background = '';
                    btn.style.borderColor = '';
                    btn.style.color = '';
                    btn.style.opacity = '1';
                }, 3000);
            }, 1500);
        });
    }

    // ==========================================
    // 8. Multi-Theme Color Switcher
    // ==========================================
    const themeSwitcher = document.querySelector('.theme-switcher');
    const switcherToggle = document.querySelector('.switcher-toggle');
    const themeDots = document.querySelectorAll('.theme-dot');

    if (switcherToggle && themeSwitcher) {
        switcherToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            themeSwitcher.classList.toggle('active');
        });
        
        document.addEventListener('click', (e) => {
            if (themeSwitcher.classList.contains('active') && !themeSwitcher.contains(e.target)) {
                themeSwitcher.classList.remove('active');
            }
        });
    }

    const setThemeColor = (color) => {
        document.documentElement.style.setProperty('--primary', color);
        localStorage.setItem('portfolio-theme', color);
        
        themeDots.forEach(dot => {
            if (dot.getAttribute('data-color') === color) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    };

    const savedTheme = localStorage.getItem('portfolio-theme');
    if (savedTheme) {
        setThemeColor(savedTheme);
    }

    themeDots.forEach(dot => {
        dot.addEventListener('click', () => {
            const color = dot.getAttribute('data-color');
            setThemeColor(color);
        });
    });

    // ==========================================
    // 9. Certificate Lightbox Modal Binding Helper
    // ==========================================
    const bindLightboxListeners = () => {
        const certLightbox = document.getElementById('certLightbox');
        const lightboxImage = document.getElementById('lightboxImage');
        const lightboxTitle = document.getElementById('lightboxTitle');
        const lightboxDownload = document.getElementById('lightboxDownload');
        const certLinks = document.querySelectorAll('.cert-link');
        const lightboxClose = document.querySelector('.lightbox-close');
        const lightboxOverlay = document.querySelector('.lightbox-overlay');

        if (certLightbox && lightboxImage && lightboxTitle) {
            certLinks.forEach(link => {
                // Clone node to clear prior event listeners
                const newLink = link.cloneNode(true);
                link.parentNode.replaceChild(newLink, link);

                newLink.addEventListener('click', (e) => {
                    e.preventDefault();
                    
                    const imgUrl = newLink.getAttribute('href');
                    const card = newLink.closest('.cert-card');
                    const titleText = card ? card.querySelector('h3').textContent : 'Certificate';
                    
                    // If it is a PDF data URL, set placeholder and handle click for direct opening
                    if (imgUrl.startsWith('data:application/pdf')) {
                        if (confirm("This credential is saved as a PDF document. Would you like to view/download the full PDF?")) {
                            const newTab = window.open();
                            if (newTab) {
                                newTab.document.write(`<iframe src="${imgUrl}" frameborder="0" style="border:0; top:0px; left:0px; bottom:0px; right:0px; width:100%; height:100%;" allowfullscreen></iframe>`);
                            }
                        }
                        return;
                    }

                    lightboxImage.src = imgUrl;
                    lightboxTitle.textContent = titleText;
                    if (lightboxDownload) {
                        lightboxDownload.href = imgUrl;
                        lightboxDownload.setAttribute('download', titleText.replace(/\s+/g, '_') + '_Certificate');
                    }
                    
                    certLightbox.classList.add('active');
                    document.body.style.overflow = 'hidden';
                });
            });

            const closeLightbox = () => {
                certLightbox.classList.remove('active');
                document.body.style.overflow = '';
            };

            if (lightboxClose) {
                const newClose = lightboxClose.cloneNode(true);
                lightboxClose.parentNode.replaceChild(newClose, lightboxClose);
                newClose.addEventListener('click', closeLightbox);
            }
            if (lightboxOverlay) {
                const newOverlay = lightboxOverlay.cloneNode(true);
                lightboxOverlay.parentNode.replaceChild(newOverlay, lightboxOverlay);
                newOverlay.addEventListener('click', closeLightbox);
            }
            
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && certLightbox.classList.contains('active')) {
                    closeLightbox();
                }
            });
        }
    };

    // ==========================================
    // 10. Interactive Resume Modal
    // ==========================================
    const resumeModal = document.getElementById('resumeModal');
    const downloadBtns = document.querySelectorAll('.download-btn');
    const resumeCloseBtns = document.querySelectorAll('.resume-close');
    const resumeOverlay = document.querySelector('.resume-overlay');
    const printResumeBtn = document.getElementById('printResume');

    if (resumeModal) {
        const closeResume = () => {
            resumeModal.classList.remove('active');
            document.body.style.overflow = '';
        };

        resumeCloseBtns.forEach(btn => {
            btn.addEventListener('click', closeResume);
        });
        if (resumeOverlay) resumeOverlay.addEventListener('click', closeResume);

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && resumeModal.classList.contains('active')) {
                closeResume();
            }
        });

        if (printResumeBtn) {
            printResumeBtn.addEventListener('click', () => {
                window.print();
            });
        }
    }

    // ==========================================
    // PK Portfolio Interactive Futuristic Upgrades JS
    // ==========================================

    // 1. Mouse Glow Position Tracking
    const mouseGlow = document.getElementById('mouseGlow');
    if (mouseGlow) {
        document.addEventListener('mousemove', (e) => {
            mouseGlow.style.opacity = '1';
            mouseGlow.style.left = `${e.clientX}px`;
            mouseGlow.style.top = `${e.clientY}px`;
        });
        document.addEventListener('mouseleave', () => {
            mouseGlow.style.opacity = '0';
        });
    }

    // 2. Light & Dark Theme Switcher
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        const isLightMode = localStorage.getItem('portfolio-lightmode') === 'true';
        
        if (isLightMode) {
            document.body.classList.add('light-mode');
            const icon = themeToggle.querySelector('i');
            if (icon) {
                icon.classList.remove('fa-moon');
                icon.classList.add('fa-sun');
            }
        }
        
        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('light-mode');
            const activeLight = document.body.classList.contains('light-mode');
            localStorage.setItem('portfolio-lightmode', activeLight);
            
            const icon = themeToggle.querySelector('i');
            if (icon) {
                if (activeLight) {
                    icon.classList.remove('fa-moon');
                    icon.classList.add('fa-sun');
                } else {
                    icon.classList.remove('fa-sun');
                    icon.classList.add('fa-moon');
                }
            }
        });
    }

    // 3. Animated Stats Counters (Intersection Observer)
    const counters = document.querySelectorAll('.counter-number');
    if (counters.length > 0) {
        const animateCounters = (counter) => {
            const target = +counter.getAttribute('data-target');
            let count = 0;
            const speed = target > 100 ? 15 : 80;
            const increment = target > 100 ? Math.ceil(target / 80) : 1;
            
            const updateCount = () => {
                count += increment;
                if (count < target) {
                    counter.innerText = count;
                    setTimeout(updateCount, speed);
                } else {
                    counter.innerText = target + '+';
                }
            };
            updateCount();
        };
        
        const observerOptions = {
            threshold: 0.2,
            rootMargin: '0px'
        };
        
        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    animateCounters(counter);
                    observer.unobserve(counter);
                }
            });
        }, observerOptions);
        
        counters.forEach(counter => observer.observe(counter));
    }

    // 4. Session Visitor Counter Local Badge
    const visitorCountEl = document.getElementById('visitorCount');
    if (visitorCountEl) {
        let currentVisits = localStorage.getItem('portfolio-visits') || 0;
        
        if (!sessionStorage.getItem('portfolio-visited-session')) {
            currentVisits = parseInt(currentVisits) + 1;
            localStorage.setItem('portfolio-visits', currentVisits);
            sessionStorage.setItem('portfolio-visited-session', 'true');
        }
        
        visitorCountEl.innerText = String(currentVisits).padStart(4, '0');
    }

    // 5. Once-Per-Session Welcome AI Modal
    const welcomePopup = document.getElementById('welcomePopup');
    const closeWelcomeBtn = document.getElementById('closeWelcomeBtn');
    if (welcomePopup && closeWelcomeBtn) {
        const welcomeShown = sessionStorage.getItem('welcome-popup-shown');
        if (!welcomeShown) {
            setTimeout(() => {
                welcomePopup.classList.add('active');
            }, 800);
        }
        
        closeWelcomeBtn.addEventListener('click', () => {
            welcomePopup.classList.remove('active');
            sessionStorage.setItem('welcome-popup-shown', 'true');
        });
    }

    // 6. Meet Digital Prashant Terminal Typing simulator
    const twinQueryBtns = document.querySelectorAll('.twin-query-btn');
    const twinOutput = document.getElementById('twinOutput');
    if (twinQueryBtns.length > 0 && twinOutput) {
        const responses = {
            who: "Scan Output: Prashant Karjagi is a forward-thinking Artificial Intelligence & Data Science student at DBATU. He specializes in designing full-stack responsive web systems, structuring clean database architectures, and analyzing data patterns to build predictive software designs.",
            skills: "Database Query Output: Core Technologies include Java, DBMS, HTML5, CSS3, JavaScript, Web Development. Core AI Competencies encompass Machine Learning models, Python, and specialized Generative AI engineering workflows.",
            projects: "System Registry Search: Featured builds include 1. Digital Library system (responsive frontend user portal). 2. Baliraja Kheti (agricultural e-commerce connector). 3. Edoc (full-stack medical scheduling portal with PHP & MySQL). 4. LLM Prompt Optimizer dashboard.",
            certificates: "Credential Verification: 1. UNICEF Passport to Earning - Digital Productivity with AI. 2. IBM Data Analyst Specialization. 3. Introduction to Artificial Intelligence & Machine Learning. 4. Simplilearn Python Programming. 5. Outskill Generative AI Mastermind. 6. Analytics Vidhya Data Science Certification.",
            journey: "Academic Timeline: Graduated primary/secondary boards in 2022. Earned IT engineering diploma in 2024. Currently pursuing B.Tech in AI & Data Science (2024-2027), researching neural integrations and intelligent UI automation.",
            goals: "Strategic Forecast: Committed to mastering enterprise no-code platforms (Unqork), engineering robust LLM application chains, and coding clean, responsive user interfaces that deliver exceptional business value."
        };
        
        let typingInterval = null;
        
        const simulateTypewriter = (text) => {
            clearInterval(typingInterval);
            twinOutput.innerHTML = '<span class="twin-output-text"></span><span class="typing-cursor"></span>';
            const textSpan = twinOutput.querySelector('.twin-output-text');
            let index = 0;
            
            typingInterval = setInterval(() => {
                if (index < text.length) {
                    textSpan.textContent += text.charAt(index);
                    index++;
                } else {
                    clearInterval(typingInterval);
                    const cursor = twinOutput.querySelector('.typing-cursor');
                    if (cursor) cursor.remove();
                }
            }, 12);
        };
        
        twinQueryBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                twinQueryBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const query = btn.getAttribute('data-query');
                if (responses[query]) {
                    simulateTypewriter(responses[query]);
                }
            });
        });
    }

    // ==========================================================================
    // 7. Advanced Conversational AI Twin Chatbot Logic
    // ==========================================================================
    const aiAssistant = document.getElementById('aiAssistant');
    const chatBody = document.getElementById('chatBody');
    const chatInput = document.getElementById('chatInput');
    const sendChatBtn = document.getElementById('sendChatBtn');
    
    if (aiAssistant && chatBody && chatInput && sendChatBtn) {
        const trigger = aiAssistant.querySelector('.assistant-trigger');
        const chatPanel = aiAssistant.querySelector('.assistant-chat-panel');
        const minimizeBtn = aiAssistant.querySelector('.chat-minimize-btn');
        
        if (trigger && chatPanel) {
            trigger.addEventListener('click', (e) => {
                e.stopPropagation();
                chatPanel.classList.toggle('active');
            });
        }
        
        if (minimizeBtn && chatPanel) {
            minimizeBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                chatPanel.classList.remove('active');
            });
        }
        
        document.addEventListener('click', (e) => {
            if (chatPanel && chatPanel.classList.contains('active') && !aiAssistant.contains(e.target)) {
                chatPanel.classList.remove('active');
            }
        });
        
        const appendMessage = (sender, text) => {
            const messageDiv = document.createElement('div');
            messageDiv.className = `chat-message ${sender}-message`;
            messageDiv.innerHTML = `<div class="message-content">${text}</div>`;
            chatBody.appendChild(messageDiv);
            chatBody.scrollTop = chatBody.scrollHeight;
        };

        // Upgraded Chat Memory & Loop Prevention State
        let conversationHistory = [];
        let lastUserMessage = "";
        let lastBotReply = "";
        let loopCounter = 0;

        const botReplies = {
            greetings: [
                "Hello there! 👋 I am Prashant's virtual Twin. How can I assist you in exploring his Artificial Intelligence & Data Science accomplishments today?",
                "Hi Visitor! 😊 Welcome to Prashant's professional command center. Ask me anything about his credentials, programming skills, or B.Tech engineering builds!",
                "Greetings! 🚀 It's a pleasure to connect with you. I am here to guide you through Prashant's tech stack, featured applications, and academic timeline. What would you like to explore?",
                "Hey! Wonderful of you to visit Prashant Karjagi's portfolio space. I am his AI guide. How can I help you navigate his universe today?"
            ],
            greetings_morning: [
                "Good morning! ☀️ Wishing you an inspiring day ahead. How can I assist you in reviewing Prashant's AI and Web projects today?",
                "A very good morning! 🌅 I am Prashant's virtual guide. Ready to dive into his technical skills or academic qualifications?"
            ],
            greetings_afternoon: [
                "Good afternoon! ☀️ I hope your day is going exceptionally well. How can I assist you in analyzing Prashant's coding profiles or certificates?",
                "Good afternoon! 😊 Welcome to Prashant's universe. Are you interested in looking at his latest B.Tech engineering developments?"
            ],
            greetings_evening: [
                "Good evening! 🌆 Thanks for visiting. How can I help you review Prashant's accomplishments or contact him for collaborations?",
                "Good evening! ✨ Prashant's command center is fully online. Let me know if you have questions about his Java, DBMS, or ML expertise!"
            ],
            who: [
                "Prashant Karjagi is a forward-thinking Artificial Intelligence and Data Science (AIDS) B.Tech student at Dr. Babasaheb Ambedkar Technological University (DBATU). With an IT Diploma from MSBTE Pune, he builds full-stack responsive web applications, administrates database schemas, and designs predictive data pipelines. He is passionate about masterminding Generative AI systems!",
                "Prashant Karjagi is a dedicated tech professional currently pursuing his B.Tech in AI & Data Science (2024-2027). He holds a 71.2% SSC score, 60.9% HSC score, and an Information Technology engineering diploma. He is focused on mastering enterprise no-code platforms (like Unqork), engineering large language model applications, and writing clean, scalable code."
            ],
            skills: [
                "Prashant's skill profile is split into two major tracks:\n1. Core Technologies: Java programming, DBMS (SQL/MySQL databases), HTML5, CSS3, JavaScript, and responsive web system construction.\n2. AI & Data Science: Python scripting, Machine Learning models, Generative AI engineering, and advanced AI developer productivity systems.",
                "Prashant excels in backend database structuring (DBMS/SQL) and Java software development. On the frontend, he builds smooth, modern UIs using HTML5, CSS3, and JavaScript. He is actively expanding his AI competency in Machine Learning, Python programming, and Large Language Model prompt engineering."
            ],
            projects: [
                "Prashant has developed several key applications:\n1. **Digital Library Management Portal** (Responsive frontend web dashboard for browsing and searching books).\n2. **Baliraja Kheti** (Agricultural e-commerce site connecting local farmers directly with consumers).\n3. **Edoc Doctor Appointment** (Full-stack doctor booking platform engineered with PHP & MySQL database architecture).\n4. **AI Prompt Generator** (A prompt-engineering web utility designed to optimize LLM inputs).",
                "Some of Prashant's notable developer builds include Baliraja Kheti (an e-commerce system built for agricultural markets), Edoc (a database-driven doctor scheduling web app), and an interactive AI Prompt Generator tool. He loves building products that deliver immediate, practical business value!"
            ],
            certificates: [
                "Prashant holds verified certifications from major global platforms:\n1. **UNICEF Passport to Earning**: Digital Productivity with AI.\n2. **IBM**: Data Analyst Professional Specialization.\n3. **Introduction to AI & Machine Learning** credential.\n4. **Simplilearn**: Python Programming Certification.\n5. **Outskill**: Generative AI Mastermind.\n6. **Analytics Vidhya**: Data Science Specialization.",
                "Prashant is continuously building his credentials! His portfolio includes certifications in AI Productivity from UNICEF, Python Programming from Simplilearn, Generative AI Mastermind from Outskill, and a professional Data Analyst Specialization from IBM."
            ],
            resume: [
                "You can inspect, print, or download Prashant's resume directly from the website! Click the 'Download Resume' button in the header or on the hero section. In the viewer, you can read his full B.Tech academic credentials and career overview.",
                "Prashant's resume is fully dynamic and managed in real-time! If you would like to view his career summaries, contact details, and tech skills, just click 'Download Resume' to launch the interactive resume modal, or download the master PDF document."
            ],
            contact: [
                "You can easily reach Prashant via email at **prashantkarajagi9211@gmail.com**! He is also highly active on LinkedIn and GitHub, both of which are linked directly in the navigation bar and footer. Feel free to shoot him an email for collaboration or developer roles!",
                "Prashant is located in Solapur, Maharashtra, India. If you would like to connect, you can drop him a line at **prashantkarajagi9211@gmail.com** or connect with him on his LinkedIn profile (Prashant Karajagi) or GitHub (Shinnu18)."
            ],
            journey: [
                "Prashant's learning timeline is built on a solid technical foundation:\n- **2021-2022**: Graduated Secondary School Certificate (SSC) with a strong 71.20% score.\n- **2022-2024**: Earned Higher Secondary Certificate (HSC) with 60.92%.\n- **2022-2024**: Earned a Diploma in Information Technology from MSBTE Pune.\n- **2024-2027**: Currently pursuing a B.Tech degree in Artificial Intelligence & Data Science at DBATU, Lonere, focusing on neural computing and intelligent interfaces.",
                "Prashant started his developer path in Solapur, earning an IT engineering diploma from MSBTE Pune. He is now completing a rigorous B.Tech in Artificial Intelligence & Data Science (2024-2027) at Dr. Babasaheb Ambedkar Technological University, preparing for enterprise-level software engineering."
            ],
            goals: [
                "Prashant's career objectives are strategic and highly technical: He aims to master enterprise no-code platforms (such as Unqork), design robust Large Language Model application chains, write highly responsive modern user interfaces, and engineer database-backed predictive software for global deployment.",
                "Looking ahead, Prashant plans to become a leading AI Engineer, blending web architecture with artificial intelligence. He is committed to learning deep neural network integrations, refining prompt pipelines, and developing clean user experiences that make AI accessible."
            ],
            loop_breaker: [
                "As I mentioned earlier, Prashant has a highly active record in these fields! Would you like to review his B.Tech projects list, see his certified credentials, or download his master resume?",
                "It looks like we are exploring similar topics! To give you a broader picture, Prashant is also certified in Python by Simplilearn and is a Generative AI Mastermind from Outskill. What else can I clarify?",
                "I've cataloged a wealth of info on that! Would you prefer to view his interactive Resume Modal directly, check his GitHub coding profiles, or ask about his B.Tech timeline?",
                "I'm keeping track of our discussion! If you're looking for work opportunities or details, you can email Prashant directly at prashantkarajagi9211@gmail.com, or see his LinkedIn!"
            ],
            unknown: [
                "That is a fascinating question! While Prashant is highly skilled in Artificial Intelligence and Data Science, that specific topic might fall outside his current academic portfolio. Would you like to explore his web projects or certifications instead?",
                "As Prashant's virtual Twin, I am deeply familiar with his B.Tech education, tech stack, and certificates! I am not entirely sure about that specific query, but I would love to tell you all about his work in Java, DBMS, or Generative AI. What interests you?",
                "Interesting question! Prashant focuses heavily on Generative AI, machine learning models, and responsive web development. If you're interested, I can walk you through his learning journey or outline his future career goals!"
            ]
        };

        const getBotReply = (msg) => {
            const text = msg.toLowerCase().trim();
            conversationHistory.push(text);

            if (conversationHistory.length > 10) conversationHistory.shift();

            if (text === lastUserMessage) {
                loopCounter++;
            } else {
                loopCounter = 0;
            }
            lastUserMessage = text;

            const getRandomItem = (arr) => arr[Math.floor(Math.random() * arr.length)];

            if (loopCounter >= 2) {
                const reply = getRandomItem(botReplies.loop_breaker);
                lastBotReply = reply;
                return reply;
            }

            const morningWords = ["good morning"];
            const afternoonWords = ["good afternoon"];
            const eveningWords = ["good evening"];
            const genericGreetings = ["hi", "hello", "hey"];

            if (morningWords.some(w => text.includes(w))) {
                return getRandomItem(botReplies.greetings_morning);
            }
            if (afternoonWords.some(w => text.includes(w))) {
                return getRandomItem(botReplies.greetings_afternoon);
            }
            if (eveningWords.some(w => text.includes(w))) {
                return getRandomItem(botReplies.greetings_evening);
            }
            if (genericGreetings.some(w => text === w || text.startsWith(w + " ") || text.endsWith(" " + w))) {
                return getRandomItem(botReplies.greetings);
            }

            if (text.includes("who is prashant") || text.includes("who is") || text.includes("about prashant") || text.includes("background") || text.includes("profile") || text.includes("prashant")) {
                return getRandomItem(botReplies.who);
            }
            if (text.includes("skills") || text.includes("skill") || text.includes("expert") || text.includes("language") || text.includes("tech stack") || text.includes("java") || text.includes("dbms") || text.includes("python")) {
                return getRandomItem(botReplies.skills);
            }
            if (text.includes("projects") || text.includes("project") || text.includes("builds") || text.includes("developed") || text.includes("apps") || text.includes("applications")) {
                return getRandomItem(botReplies.projects);
            }
            if (text.includes("certificates") || text.includes("certificate") || text.includes("credentials") || text.includes("certifications") || text.includes("certified")) {
                return getRandomItem(botReplies.certificates);
            }
            if (text.includes("resume") || text.includes("cv") || text.includes("download") || text.includes("view")) {
                return getRandomItem(botReplies.resume);
            }
            if (text.includes("contact") || text.includes("email") || text.includes("reach") || text.includes("phone") || text.includes("solapur") || text.includes("linkedin") || text.includes("github")) {
                return getRandomItem(botReplies.contact);
            }
            if (text.includes("learning journey") || text.includes("journey") || text.includes("education") || text.includes("college") || text.includes("university") || text.includes("diploma") || text.includes("hsc") || text.includes("ssc") || text.includes("timeline")) {
                return getRandomItem(botReplies.journey);
            }
            if (text.includes("goals") || text.includes("goal") || text.includes("future") || text.includes("career") || text.includes("objectives")) {
                return getRandomItem(botReplies.goals);
            }

            const reply = getRandomItem(botReplies.unknown);
            lastBotReply = reply;
            return reply;
        };
        
        const handleSend = () => {
            const message = chatInput.value.trim();
            if (!message) return;
            
            appendMessage('user', message);
            chatInput.value = '';
            
            setTimeout(() => {
                const reply = getBotReply(message);
                appendMessage('bot', reply);
            }, 550);
        };
        
        sendChatBtn.addEventListener('click', handleSend);
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                handleSend();
            }
        });
        
        const suggestBtns = aiAssistant.querySelectorAll('.suggest-btn');
        suggestBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const askValue = btn.getAttribute('data-ask');
                appendMessage('user', btn.textContent);
                setTimeout(() => {
                    const reply = getBotReply(askValue);
                    appendMessage('bot', reply);
                }, 400);
            });
        });
    }

    // 8. 3D Project Card Hover Tilt Logic
    const projectCards = document.querySelectorAll('.project-card');
    if (projectCards.length > 0) {
        projectCards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = ((y - centerY) / centerY) * 7; // Max 7 degrees
                const rotateY = ((centerX - x) / centerX) * 7; // Max 7 degrees
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
            });
        });
    }

    // ==========================================================================
    // PK Portfolio Management Systems Logic & Integration (CRUD & Local Storage)
    // ==========================================================================

    // Helper: Convert File to Base64
    const fileToBase64 = (file) => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve(reader.result);
            reader.onerror = (error) => reject(error);
        });
    };

    // 1. Unified Certificate Database
    const defaultCerts = [
        {
            id: 'default-1',
            title: "Digital Productivity with AI",
            org: "UNICEF Passport to Earning",
            date: "2023-11-15",
            desc: "Learned fundamentals of digital productivity using AI tools, automating tasks, and optimizing professional workflows.",
            skills: "Generative AI, AI Productivity Tools, Automation",
            link: "https://academy.unqork.com/web/en/app/profile/content-assign/my-assignments",
            image: "unicef.jpg.jpeg"
        },
        {
            id: 'default-2',
            title: "IBM Data Analyst Specialization",
            org: "IBM / Coursera",
            date: "2024-01-20",
            desc: "Mastered data analysis techniques, data visualization using Python, SQL database queries, and analytical reporting.",
            skills: "Data Analysis, SQL, Python, Data Visualization",
            link: "https://www.linkedin.com/in/prashant-karajagi-333945280",
            image: "ibm.jpg.jpeg"
        },
        {
            id: 'default-3',
            title: "Introduction to Artificial Intelligence & Machine Learning",
            org: "DBATU / Outskill",
            date: "2024-02-18",
            desc: "Explored basic algorithms of supervised and unsupervised machine learning, neural networks, and regression models.",
            skills: "Machine Learning, Artificial Intelligence, Python",
            link: "",
            image: "aiml.jpg.jpeg"
        },
        {
            id: 'default-4',
            title: "Python Programming",
            org: "Simplilearn",
            date: "2023-09-05",
            desc: "Learned essential Python programming concepts, object-oriented programming, data structures, and scripting.",
            skills: "Python, OOP, Scripting",
            link: "",
            image: "simplilearn.jpg.jpeg"
        },
        {
            id: 'default-5',
            title: "Generative AI Mastermind",
            org: "Outskill",
            date: "2024-04-02",
            desc: "Deep dive into Large Language Models, prompt engineering, application chaining, and modern AI development frameworks.",
            skills: "Generative AI, Prompt Engineering, LLMs",
            link: "",
            image: "genai.jpeg"
        },
        {
            id: 'default-6',
            title: "Data Science Certification",
            org: "Analytics Vidhya",
            date: "2024-05-10",
            desc: "Gained proficiency in data modeling, statistical hypothesis testing, clean database structures, and predictive models.",
            skills: "Data Science, Statistics, Predictive Modeling",
            link: "https://www.geeksforgeeks.org/profile/prashantkarf1x8",
            image: "analytics_vidhya.jpg.jpeg"
        }
    ];

    let portfolioCerts = JSON.parse(localStorage.getItem('pk-portfolio-certs'));
    if (!portfolioCerts || portfolioCerts.length === 0) {
        portfolioCerts = [...defaultCerts];
        localStorage.setItem('pk-portfolio-certs', JSON.stringify(portfolioCerts));
    }

    const renderCertificates = () => {
        const container = document.getElementById('certsContainer');
        if (!container) return;

        container.innerHTML = '';
        portfolioCerts.forEach(cert => {
            const card = document.createElement('div');
            card.className = 'cert-card glass-morphism reveal-up';
            
            const dateObj = new Date(cert.date);
            const formattedDate = isNaN(dateObj.getTime()) ? cert.date : dateObj.toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric'
            });

            const skillsBadges = cert.skills.split(',')
                .map(s => `<span class="skill-badge">${s.trim()}</span>`)
                .join('');

            let imgSrc = cert.image;
            if (imgSrc.startsWith('data:application/pdf')) {
                imgSrc = `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='200' viewBox='0 0 300 200'><rect width='100%' height='100%' fill='%230b0e14' rx='8'/><rect x='10' y='10' width='280' height='180' rx='8' fill='none' stroke='%2300f3ff' stroke-width='1.5' stroke-dasharray='5,5'/><g transform='translate(130, 45)'><path d='M0 0h40v50H0z' fill='none' stroke='%2300f3ff' stroke-width='2'/><path d='M25 0v15h15' fill='none' stroke='%2300f3ff' stroke-width='2'/><path d='M10 20h20M10 30h20M10 40h15' stroke='%2300f3ff' stroke-width='1.5'/></g><text x='150' y='130' fill='%23ffffff' font-family='Orbitron, sans-serif' font-size='12' font-weight='bold' text-anchor='middle'>PDF CREDENTIAL</text><text x='150' y='155' fill='%2300f3ff' font-family='Orbitron, sans-serif' font-size='10' text-anchor='middle'>CLICK TO VIEW</text></svg>`;
            }

            card.innerHTML = `
                <div class="cert-image-container">
                    <a href="${cert.image}" class="cert-link">
                        <img src="${imgSrc}" alt="${cert.title}">
                    </a>
                </div>
                <div class="cert-content">
                    <h3>${cert.title}</h3>
                    <p class="cert-org"><i class="fas fa-university"></i> ${cert.org}</p>
                    <p class="cert-date font-orbitron"><i class="fas fa-calendar-alt"></i> ${formattedDate}</p>
                    <p class="cert-description">${cert.desc}</p>
                    <div class="cert-skills-list">
                        ${skillsBadges}
                    </div>
                    ${cert.link ? `
                    <a href="${cert.link}" target="_blank" class="cert-verify-link" style="display:inline-block; margin-top:15px; color:var(--primary); font-family:'Orbitron',sans-serif; font-size:0.8rem; text-shadow:0 0 5px rgba(0,243,255,0.2);"><i class="fas fa-external-link-alt"></i> Verify Credential</a>
                    ` : ''}
                </div>
            `;
            container.appendChild(card);
        });

        bindLightboxListeners();
    };

    const renderDashboardCerts = (filter = '') => {
        const listContainer = document.getElementById('dashboardCertsList');
        if (!listContainer) return;

        listContainer.innerHTML = '';
        const searchVal = filter.toLowerCase().trim();

        const filtered = portfolioCerts.filter(cert => {
            return cert.title.toLowerCase().includes(searchVal) ||
                   cert.org.toLowerCase().includes(searchVal) ||
                   cert.skills.toLowerCase().includes(searchVal);
        });

        if (filtered.length === 0) {
            listContainer.innerHTML = '<p class="text-center font-orbitron" style="padding:20px; color:var(--text-muted);">No matching credentials registered</p>';
            return;
        }

        filtered.forEach(cert => {
            const item = document.createElement('div');
            item.className = 'console-cert-item';
            
            let imgSrc = cert.image;
            if (imgSrc.startsWith('data:application/pdf')) {
                imgSrc = `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='70' viewBox='0 0 100 70'><rect width='100%' height='100%' fill='%230b0e14' rx='4'/><text x='50' y='40' fill='%2300f3ff' font-family='Orbitron' font-size='8' text-anchor='middle'>PDF</text></svg>`;
            }

            item.innerHTML = `
                <div class="console-cert-img">
                    <img src="${imgSrc}" alt="${cert.title}">
                </div>
                <div class="console-cert-info">
                    <h4>${cert.title}</h4>
                    <p>${cert.org} | ${cert.date}</p>
                </div>
                <div class="console-cert-actions">
                    <button class="btn-console edit-btn" data-id="${cert.id}" title="Edit"><i class="fas fa-edit"></i></button>
                    <button class="btn-console delete-btn" data-id="${cert.id}" title="Delete"><i class="fas fa-trash-alt"></i></button>
                </div>
            `;
            listContainer.appendChild(item);
        });

        listContainer.querySelectorAll('.edit-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-id');
                const cert = portfolioCerts.find(c => c.id === id);
                if (cert) {
                    showCertForm(cert);
                }
            });
        });

        listContainer.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-id');
                if (confirm("Are you sure you want to delete this certificate? This action cannot be undone.")) {
                    portfolioCerts = portfolioCerts.filter(c => c.id !== id);
                    localStorage.setItem('pk-portfolio-certs', JSON.stringify(portfolioCerts));
                    renderCertificates();
                    renderDashboardCerts(document.getElementById('searchCerts').value || '');
                }
            });
        });
    };

    const showCertForm = (cert = null) => {
        const formContainer = document.getElementById('certFormContainer');
        const form = document.getElementById('certForm');
        const titleEl = document.getElementById('certFormTitle');
        
        if (!formContainer || !form) return;

        form.reset();
        
        if (cert) {
            titleEl.textContent = "Edit Certificate";
            document.getElementById('certId').value = cert.id;
            document.getElementById('certTitle').value = cert.title;
            document.getElementById('certOrg').value = cert.org;
            document.getElementById('certDate').value = cert.date;
            document.getElementById('certLink').value = cert.link || '';
            document.getElementById('certDesc').value = cert.desc;
            document.getElementById('certSkills').value = cert.skills;
            document.getElementById('certImageBase64').value = cert.image;
            document.getElementById('certFileInfo').textContent = cert.image.startsWith('data:') ? 'Custom uploaded asset (Ready)' : cert.image;
        } else {
            titleEl.textContent = "Add New Certificate";
            document.getElementById('certId').value = '';
            document.getElementById('certImageBase64').value = '';
            document.getElementById('certFileInfo').textContent = "No file selected (Supports JPG, PNG, PDF | Max 1.5MB)";
        }

        formContainer.style.display = 'block';
        formContainer.scrollIntoView({ behavior: 'smooth' });
    };

    const initCertUpload = () => {
        const dropzone = document.getElementById('certDropzone');
        const fileInput = document.getElementById('certFileInput');
        const fileInfo = document.getElementById('certFileInfo');
        const base64Input = document.getElementById('certImageBase64');

        if (!dropzone || !fileInput) return;

        dropzone.addEventListener('click', () => fileInput.click());

        dropzone.addEventListener('dragover', (e) => {
            e.preventDefault();
            dropzone.classList.add('dragover');
        });

        dropzone.addEventListener('dragleave', () => {
            dropzone.classList.remove('dragover');
        });

        dropzone.addEventListener('drop', (e) => {
            e.preventDefault();
            dropzone.classList.remove('dragover');
            if (e.dataTransfer.files.length > 0) {
                handleCertFile(e.dataTransfer.files[0]);
            }
        });

        fileInput.addEventListener('change', (e) => {
            if (e.target.files.length > 0) {
                handleCertFile(e.target.files[0]);
            }
        });

        const handleCertFile = async (file) => {
            if (file.size > 1.5 * 1024 * 1024) {
                alert("File size exceeds 1.5MB threshold. Please compress or select a smaller asset.");
                fileInfo.textContent = "Error: File too large (>1.5MB)";
                fileInfo.style.color = "#ff0055";
                return;
            }

            fileInfo.style.color = "";
            fileInfo.textContent = `Loading: ${file.name} (${Math.round(file.size / 1024)} KB)...`;

            try {
                const base64 = await fileToBase64(file);
                base64Input.value = base64;
                fileInfo.textContent = `Success: ${file.name} loaded`;
            } catch (err) {
                console.error(err);
                fileInfo.textContent = "Error reading file";
                fileInfo.style.color = "#ff0055";
            }
        };
    };

    // 2. Unified Resume Database & System
    const defaultResume = {
        title: "Prashant Karajagi - Artificial Intelligence & Data Science CV",
        description: "Passionate Artificial Intelligence and Data Science student with strong foundations in software development, database systems, and modern AI tools. Experienced in building responsive full-stack websites and designing analytical solutions.",
        lastUpdated: "2026-05-20",
        skills: "Java, Python, DBMS, SQL, Generative AI, Machine Learning, Web Development",
        fileBase64: ""
    };

    let portfolioResume = JSON.parse(localStorage.getItem('pk-portfolio-resume'));
    if (!portfolioResume) {
        portfolioResume = { ...defaultResume };
        localStorage.setItem('pk-portfolio-resume', JSON.stringify(portfolioResume));
    }

    const applyResumeData = () => {
        // Download Resume buttons setup
        const downloadButtons = document.querySelectorAll('.download-btn');
        downloadButtons.forEach(btn => {
            if (portfolioResume.fileBase64) {
                btn.setAttribute('href', portfolioResume.fileBase64);
                btn.setAttribute('download', portfolioResume.title.replace(/[^a-zA-Z0-9]/g, '_') + '.pdf');
                
                // Let natural download execute
                btn.onclick = (e) => {
                    e.stopPropagation();
                };
            } else {
                btn.setAttribute('href', '#');
                btn.onclick = (e) => {
                    e.preventDefault();
                    if (resumeModal) {
                        resumeModal.classList.add('active');
                        document.body.style.overflow = 'hidden';
                    }
                };
            }
        });

        // Inject active metadata into public Resume modal
        if (resumeModal) {
            const summarySec = resumeModal.querySelector('.resume-sec p');
            if (summarySec) {
                summarySec.textContent = portfolioResume.description;
            }
            
            const skillsSec = resumeModal.querySelector('.resume-col .resume-sec:nth-child(1)');
            if (skillsSec) {
                skillsSec.innerHTML = `
                    <h3><i class="fas fa-code"></i> Skills Highlighted</h3>
                    <p><strong>Active Set:</strong> ${portfolioResume.skills}</p>
                    <p class="font-orbitron" style="font-size: 0.75rem; color: var(--primary); margin-top: 10px;">
                       <i class="fas fa-clock"></i> LAST UPDATED: ${portfolioResume.lastUpdated}
                    </p>
                `;
            }
        }
    };

    const initResumeForm = () => {
        const form = document.getElementById('resumeForm');
        if (!form) return;

        document.getElementById('resumeTitle').value = portfolioResume.title;
        document.getElementById('resumeSkills').value = portfolioResume.skills;
        document.getElementById('resumeDesc').value = portfolioResume.description;
        document.getElementById('resumeDate').value = portfolioResume.lastUpdated;
        document.getElementById('resumeFileBase64').value = portfolioResume.fileBase64 || '';
        
        const fileInfo = document.getElementById('resumeFileInfo');
        const statusIndicator = document.getElementById('resumeActiveStatus');

        if (portfolioResume.fileBase64) {
            fileInfo.textContent = "Custom PDF Document loaded";
            if (statusIndicator) statusIndicator.style.display = "block";
        } else {
            fileInfo.textContent = "No document uploaded (System prints dynamic CV)";
            if (statusIndicator) statusIndicator.style.display = "none";
        }

        const dropzone = document.getElementById('resumeDropzone');
        const fileInput = document.getElementById('resumeFileInput');
        const base64Input = document.getElementById('resumeFileBase64');

        if (dropzone && fileInput) {
            dropzone.addEventListener('click', () => fileInput.click());

            dropzone.addEventListener('dragover', (e) => {
                e.preventDefault();
                dropzone.classList.add('dragover');
            });

            dropzone.addEventListener('dragleave', () => {
                dropzone.classList.remove('dragover');
            });

            dropzone.addEventListener('drop', (e) => {
                e.preventDefault();
                dropzone.classList.remove('dragover');
                if (e.dataTransfer.files.length > 0) {
                    handleResumeFile(e.dataTransfer.files[0]);
                }
            });

            fileInput.addEventListener('change', (e) => {
                if (e.target.files.length > 0) {
                    handleResumeFile(e.target.files[0]);
                }
            });
        }

        const handleResumeFile = async (file) => {
            if (file.type !== "application/pdf") {
                alert("Only PDF documents are supported for master resume uploads.");
                return;
            }
            if (file.size > 1.5 * 1024 * 1024) {
                alert("File size exceeds 1.5MB. Please choose a smaller file to avoid browser quota blocks.");
                return;
            }

            fileInfo.textContent = `Loading: ${file.name}...`;

            try {
                const base64 = await fileToBase64(file);
                base64Input.value = base64;
                fileInfo.textContent = `Success: ${file.name} loaded`;
                if (statusIndicator) statusIndicator.style.display = "block";
            } catch (err) {
                console.error(err);
                fileInfo.textContent = "Error reading file";
                if (statusIndicator) statusIndicator.style.display = "none";
            }
        };

        form.addEventListener('submit', (e) => {
            e.preventDefault();

            portfolioResume.title = document.getElementById('resumeTitle').value;
            portfolioResume.skills = document.getElementById('resumeSkills').value;
            portfolioResume.description = document.getElementById('resumeDesc').value;
            portfolioResume.lastUpdated = document.getElementById('resumeDate').value;
            portfolioResume.fileBase64 = document.getElementById('resumeFileBase64').value;

            localStorage.setItem('pk-portfolio-resume', JSON.stringify(portfolioResume));
            
            applyResumeData();
            alert("System CV database successfully updated!");
        });
    };

    // 3. Unified Social Links Database
    const defaultLinks = {
        linkedin: "https://www.linkedin.com/in/prashant-karajagi-333945280",
        github: "https://github.com/Shinnu18",
        email: "prashantkarajagi9211@gmail.com",
        gfg: "https://www.geeksforgeeks.org/profile/prashantkarf1x8",
        unqork: "https://academy.unqork.com/web/en/app/profile/content-assign/my-assignments"
    };

    let portfolioLinks = JSON.parse(localStorage.getItem('pk-portfolio-links'));
    if (!portfolioLinks) {
        portfolioLinks = { ...defaultLinks };
        localStorage.setItem('pk-portfolio-links', JSON.stringify(portfolioLinks));
    }

    const applyProfileLinks = () => {
        const emailVal = portfolioLinks.email.trim();
        const mailtoLink = emailVal.startsWith('mailto:') ? emailVal : `mailto:${emailVal}`;

        // Hero email link
        const heroEmail = document.querySelector('a[aria-label="Email"]');
        if (heroEmail) heroEmail.setAttribute('href', mailtoLink);

        // LinkedIn link
        const linkedinLinks = document.querySelectorAll('a[href*="linkedin.com"]');
        linkedinLinks.forEach(link => {
            if (!link.classList.contains('console-tab-btn')) {
                link.setAttribute('href', portfolioLinks.linkedin);
            }
        });

        // GitHub link
        const githubLinks = document.querySelectorAll('a[href*="github.com"]');
        githubLinks.forEach(link => {
            link.setAttribute('href', portfolioLinks.github);
        });

        // Contact details text
        const contactEmailBox = document.querySelector('.contact-details .item p');
        if (contactEmailBox) {
            contactEmailBox.textContent = emailVal.replace('mailto:', '');
        }

        // Achievements Profile Links
        const gfgLink = document.querySelector('#achievements .profile-card a[href*="geeksforgeeks.org"]');
        if (gfgLink) {
            gfgLink.setAttribute('href', portfolioLinks.gfg);
        }

        const unqorkLink = document.querySelector('#achievements .profile-card a[href*="unqork.com"]');
        if (unqorkLink) {
            unqorkLink.setAttribute('href', portfolioLinks.unqork);
        }
    };

    const initLinksForm = () => {
        const form = document.getElementById('linksForm');
        if (!form) return;

        document.getElementById('linkLinkedIn').value = portfolioLinks.linkedin;
        document.getElementById('linkGitHub').value = portfolioLinks.github;
        document.getElementById('linkEmail').value = portfolioLinks.email;
        document.getElementById('linkGFG').value = portfolioLinks.gfg;
        document.getElementById('linkUnqork').value = portfolioLinks.unqork;

        form.addEventListener('submit', (e) => {
            e.preventDefault();

            portfolioLinks.linkedin = document.getElementById('linkLinkedIn').value;
            portfolioLinks.github = document.getElementById('linkGitHub').value;
            portfolioLinks.email = document.getElementById('linkEmail').value;
            portfolioLinks.gfg = document.getElementById('linkGFG').value;
            portfolioLinks.unqork = document.getElementById('linkUnqork').value;

            localStorage.setItem('pk-portfolio-links', JSON.stringify(portfolioLinks));
            applyProfileLinks();
            alert("External connection links applied successfully!");
        });
    };

    // 4. Admin Auth & Tab System Controllers
    const initDashboardControls = () => {
        const toggleBtn = document.getElementById('dashboardToggle');
        const modal = document.getElementById('dashboardModal');
        const authView = document.getElementById('dashboardAuthView');
        const consoleView = document.getElementById('dashboardConsoleView');
        const passcodeInp = document.getElementById('adminPasscode');
        const submitAuthBtn = document.getElementById('submitAuthBtn');
        const closeAuthBtn = document.getElementById('closeAuthBtn');
        const closeConsoleBtn = document.getElementById('closeConsoleBtn');
        const errorMsg = document.getElementById('authErrorMessage');
        const addCertBtnPublic = document.getElementById('addCertBtnPublic');

        if (!modal) return;

        const openModal = () => {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
            
            if (sessionStorage.getItem('pk-admin-auth') === 'true') {
                authView.style.display = 'none';
                consoleView.style.display = 'block';
                renderDashboardCerts();
            } else {
                authView.style.display = 'block';
                consoleView.style.display = 'none';
                if (passcodeInp) {
                    passcodeInp.value = '';
                    passcodeInp.focus();
                }
                if (errorMsg) errorMsg.style.display = 'none';
            }
        };

        const closeModal = () => {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        };

        if (toggleBtn) toggleBtn.addEventListener('click', openModal);
        if (addCertBtnPublic) addCertBtnPublic.addEventListener('click', openModal);
        
        if (closeAuthBtn) closeAuthBtn.addEventListener('click', closeModal);
        if (closeConsoleBtn) closeConsoleBtn.addEventListener('click', closeModal);

        const overlay = modal.querySelector('.dashboard-modal-overlay');
        if (overlay) overlay.addEventListener('click', closeModal);

        const handleAuth = () => {
            const passcode = passcodeInp.value.trim();
            if (passcode === 'admin') {
                sessionStorage.setItem('pk-admin-auth', 'true');
                if (errorMsg) errorMsg.style.display = 'none';
                
                authView.style.display = 'none';
                consoleView.style.display = 'block';
                renderDashboardCerts();
            } else {
                if (errorMsg) {
                    errorMsg.style.display = 'block';
                    errorMsg.classList.add('shake');
                    setTimeout(() => errorMsg.classList.remove('shake'), 500);
                }
            }
        };

        if (submitAuthBtn) submitAuthBtn.addEventListener('click', handleAuth);
        if (passcodeInp) {
            passcodeInp.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') handleAuth();
            });
            passcodeInp.addEventListener('input', () => {
                if (errorMsg) errorMsg.style.display = 'none';
            });
        }

        const tabs = modal.querySelectorAll('.console-tab-btn');
        const panels = modal.querySelectorAll('.console-panel');

        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const targetTab = tab.getAttribute('data-tab');
                
                tabs.forEach(t => t.classList.remove('active'));
                panels.forEach(p => p.classList.remove('active'));

                tab.classList.add('active');
                const activePanel = document.getElementById(targetTab);
                if (activePanel) activePanel.classList.add('active');

                if (targetTab === 'tab-certs') {
                    const formContainer = document.getElementById('certFormContainer');
                    if (formContainer) formContainer.style.display = 'none';
                    renderDashboardCerts();
                }
            });
        });

        const searchInput = document.getElementById('searchCerts');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                renderDashboardCerts(e.target.value);
            });
        }

        const addCertConsoleBtn = document.getElementById('addCertBtn');
        if (addCertConsoleBtn) {
            addCertConsoleBtn.addEventListener('click', () => {
                showCertForm(null);
            });
        }

        const cancelCertBtn = document.getElementById('cancelCertBtn');
        if (cancelCertBtn) {
            cancelCertBtn.addEventListener('click', () => {
                const formContainer = document.getElementById('certFormContainer');
                if (formContainer) formContainer.style.display = 'none';
            });
        }

        const certForm = document.getElementById('certForm');
        if (certForm) {
            certForm.addEventListener('submit', (e) => {
                e.preventDefault();

                const id = document.getElementById('certId').value;
                const title = document.getElementById('certTitle').value;
                const org = document.getElementById('certOrg').value;
                const date = document.getElementById('certDate').value;
                const link = document.getElementById('certLink').value;
                const desc = document.getElementById('certDesc').value;
                const skills = document.getElementById('certSkills').value;
                let image = document.getElementById('certImageBase64').value;

                if (!image) {
                    image = `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='200' viewBox='0 0 300 200'><rect width='100%' height='100%' fill='%230b0e14' rx='8'/><rect x='10' y='10' width='280' height='180' rx='8' fill='none' stroke='%2300f3ff' stroke-width='1.5'/><text x='150' y='100' fill='%23ffffff' font-family='Orbitron, sans-serif' font-size='14' text-anchor='middle'>PK CREDENTIAL</text><text x='150' y='125' fill='%2300f3ff' font-family='Orbitron, sans-serif' font-size='10' text-anchor='middle'>VERIFIED ASSET</text></svg>`;
                }

                if (id) {
                    const certIndex = portfolioCerts.findIndex(c => c.id === id);
                    if (certIndex !== -1) {
                        portfolioCerts[certIndex] = { id, title, org, date, link, desc, skills, image };
                    }
                } else {
                    const newId = 'custom-' + Date.now();
                    portfolioCerts.push({ id: newId, title, org, date, link, desc, skills, image });
                }

                localStorage.setItem('pk-portfolio-certs', JSON.stringify(portfolioCerts));
                
                renderCertificates();
                renderDashboardCerts(searchInput.value || '');
                
                const formContainer = document.getElementById('certFormContainer');
                if (formContainer) formContainer.style.display = 'none';
            });
        }
    };

    // Initialize all components
    renderCertificates();
    applyResumeData();
    applyProfileLinks();
    initDashboardControls();
    initCertUpload();
    initResumeForm();
    initLinksForm();

});