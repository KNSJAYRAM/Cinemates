document.addEventListener('DOMContentLoaded', () => {

    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenuBtn.classList.toggle('active');
            navLinks.classList.toggle('active');

            // Prevent body scroll when menu is open
            if (navLinks.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });
    }

    // Close mobile menu when a link is clicked
    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuBtn.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Intersection Observer for scroll animations (fade in team cards)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply initial state and observe cards
    const animatedCards = document.querySelectorAll('.masonry-card, .event-card');
    animatedCards.forEach((card, index) => {
        // Set initial state
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s, border-color 0.3s ease, box-shadow 0.3s ease`;

        observer.observe(card);
    });

    // SPA Routing Logic
    const sections = {
        'home': [document.getElementById('home'), document.getElementById('home-teasers')],
        'about': [document.getElementById('about')],
        'events': [document.getElementById('events')],
        'team': [document.getElementById('team')],
        'gallery': [document.getElementById('gallery')],
        'sponsors': [document.getElementById('sponsors')],
        'faq': [document.getElementById('faq')],
        'register': [document.getElementById('register')]
    };

    function showSection(sectionName) {
        // Hide all sections
        Object.values(sections).forEach(group => {
            if (group) {
                group.forEach(el => {
                    if (el) el.style.display = 'none';
                });
            }
        });

        // Show target section
        if (sections[sectionName]) {
            sections[sectionName].forEach(el => {
                if (el) {
                    if (el.tagName === 'HEADER' || el.classList.contains('split-teasers') || el.classList.contains('register-section')) {
                        el.style.display = 'flex';
                    } else {
                        el.style.display = 'block';
                    }
                }
            });
        }
    }

    // Add click listeners to all internal links
    const allInternalLinks = document.querySelectorAll('a[href^="#"], .logo-wrapper');
    allInternalLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const href = link.getAttribute('href');
            let target = 'home'; // default to home if # or empty

            if (href && href.length > 1) {
                target = href.substring(1);
            }

            // Only act if target exists in our SPA map
            if (sections[target]) {
                showSection(target);
                window.scrollTo(0, 0);
            } else {
                // If it's something like faq that isn't mapped, just route home for now
                showSection('home');
                window.scrollTo(0, 0);
            }

            // Close mobile menu if open
            const navLinksContainer = document.querySelector('.nav-links');
            const menuToggle = document.getElementById('mobile-menu');
            if (navLinksContainer && navLinksContainer.classList.contains('active')) {
                navLinksContainer.classList.remove('active');
                if (menuToggle) menuToggle.classList.remove('active');
            }
        });
    });

    // Run once on load to ensure only home is visible initially
    showSection('home');
    // Team Data generated dynamically
    const wingsData = [
        { name: "Stage Wing (Event)", members: [{ name: "Sahasra", role: "Executive Head" }] },
        { name: "Hosting Wing (Event)", members: [{ name: "Amyuktha", role: "Co-Head" }, { name: "Vishrutha", role: "Head" }] },
        { name: "Stage Wing (Production)", members: [{ name: "Farhaan", role: "Head" }, { name: "Akbar", role: "Co-Head" }] },
        { name: "Hospitality Wing", members: [{ name: "Sritha", role: "Organizer" }, { name: "Hansika", role: "Organizer" }, { name: "Dinesh", role: "Organizer" }, { name: "Kusuma", role: "Organizer" }] },
        { name: "Cinematic Events Wing", members: [{ name: "Manoj", role: "Head" }, { name: "Singh", role: "Co-Head" }] },
        { name: "Registration Wing", members: [{ name: "Yogeshwar", role: "Head" }, { name: "Jaanu", role: "Co-Head" }, { name: "Raghavendra", role: "Co-Head" }] },
        { name: "Logistics Wing", members: [{ name: "Rama Krishna", role: "Co-Head" }, { name: "Akhil", role: "Head" }] },
        { name: "Stalls Wing", members: [{ name: "Lalith Satvik", role: "Organizer" }, { name: "Akbar", role: "Organizer" }] },
        { name: "Finance Wing", members: [{ name: "Durgesh", role: "Lead" }, { name: "Amyuktha", role: "Head" }, { name: "Farhan", role: "Co-Head" }] },
        { name: "Marketing Wing", members: [{ name: "Aswitha", role: "Head" }, { name: "Navyatha", role: "Co-Head" }] },
        { name: "Editors", members: [{ name: "Kireeti", role: "Head" }, { name: "Skanda", role: "Lead" }, { name: "Likith", role: "Co-Head" }] },
        { name: "Cultural Wing", members: [{ name: "Navyatha", role: "Head" }, { name: "Saani", role: "Co-Head" }] },
        { name: "Design & Decor Wing", members: [{ name: "T. Sai Khyathi", role: "Head" }, { name: "Manohar", role: "Co-Head" }] },
        { name: "Writers & Documentation", members: [{ name: "Aashish", role: "Head" }, { name: "Amuktha", role: "Co-Head" }] },
        { name: "Technical Wing", members: [{ name: "Vardhan", role: "Head" }, { name: "Dheeraj", role: "Co-Head" }] },
        { name: "Sponsors Wing", members: [{ name: "Roselin", role: "Co-Head" }, { name: "Deepak", role: "Head" }] },
        { name: "Non-Tech Wing", members: [{ name: "Ramkumar", role: "Head" }, { name: "Jathin", role: "Organizer" }, { name: "Dushyanth", role: "Co-Head" }] },
        { name: "Photography & Videography", members: [{ name: "Muneer", role: "Head" }, { name: "Moksha", role: "Co-Head" }] },
        { name: "Website", members: [{ name: "Mahesh", role: "Organizer" }, { name: "JayRam", role: "Head" }, { name: "Rithwik", role: "Organizer" }] }
    ];

    const teamImages = [
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=300&h=300",
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300&h=300",
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300&h=300",
        "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=300&h=300",
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=300&h=300",
        "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=300&h=300"
    ];

    const teamContainer = document.querySelector('.team-interactive-container');
    if (teamContainer) {
        let sidebarHTML = '<div class="team-sidebar">';
        wingsData.forEach((wing, index) => {
            const activeCls = index === 0 ? " active" : "";
            sidebarHTML += `<button class="wing-tab${activeCls}" data-target="wing-${index}">${wing.name}</button>\n`;
        });
        sidebarHTML += '</div>';

        let contentHTML = '<div class="team-content">';
        wingsData.forEach((wing, index) => {
            const displayStyle = index === 0 ? ' style="display: block;"' : ' style="display: none;"';
            contentHTML += `<div class="wing-section" id="wing-${index}"${displayStyle}>
                                <h3 class="wing-title">${wing.name}</h3>
                                <div class="wing-members-grid">`;

            wing.members.forEach(member => {
                const img = teamImages[Math.floor(Math.random() * teamImages.length)];
                contentHTML += `<div class="member-photo-card" data-name="${member.name}" data-role="${member.role}" data-image="${img}" data-contribution="Leading operations and ensuring successful execution of the ${wing.name} initiatives.">
                                    <div class="member-img-wrap">
                                        <img src="${img}" alt="${member.name}">
                                        <div class="member-overlay">View Contribution</div>
                                    </div>
                                    <div class="member-info">
                                        <h4 class="m-name">${member.name}</h4>
                                        <p class="m-role">${member.role}</p>
                                    </div>
                                </div>`;
            });

            contentHTML += `    </div>
                            </div>`;
        });
        contentHTML += '</div>';

        teamContainer.innerHTML = sidebarHTML + contentHTML;
    }

    // Team Sidebar Interaction Logic
    const wingTabs = document.querySelectorAll('.wing-tab');
    const wingSections = document.querySelectorAll('.wing-section');

    if (wingTabs.length > 0 && wingSections.length > 0) {
        wingTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                wingTabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');

                wingSections.forEach(section => {
                    section.style.display = 'none';
                });

                const targetId = tab.dataset.target;
                const targetSection = document.getElementById(targetId);
                if (targetSection) {
                    targetSection.style.display = 'block';
                }
            });
        });
    }

    // Contribution Modal Logic
    const modal = document.getElementById('member-modal');
    const modalClose = document.querySelector('.modal-close');
    const memberCards = document.querySelectorAll('.member-photo-card');

    if (modal && memberCards.length > 0) {
        const modalImg = document.getElementById('modal-img');
        const modalName = document.getElementById('modal-name');
        const modalRole = document.getElementById('modal-role');
        const modalContribution = document.getElementById('modal-contribution');

        memberCards.forEach(card => {
            card.addEventListener('click', () => {
                modalImg.src = card.dataset.image;
                modalName.textContent = card.dataset.name;
                modalRole.textContent = card.dataset.role;
                modalContribution.textContent = card.dataset.contribution;

                modal.classList.add('show');
                document.body.style.overflow = 'hidden';
            });
        });

        const closeModal = () => {
            modal.classList.remove('show');
            document.body.style.overflow = '';
        };

        modalClose.addEventListener('click', closeModal);

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });
    }

    // FAQ Accordion Logic
    const faqItems = document.querySelectorAll('.faq-item');
    if (faqItems.length > 0) {
        faqItems.forEach(item => {
            const questionBtn = item.querySelector('.faq-question');
            questionBtn.addEventListener('click', () => {
                const isActive = item.classList.contains('active');

                // Close all other items
                faqItems.forEach(otherItem => {
                    otherItem.classList.remove('active');
                    const otherAnswer = otherItem.querySelector('.faq-answer');
                    if (otherAnswer) otherAnswer.style.maxHeight = null;
                });

                // Toggle current item
                if (!isActive) {
                    item.classList.add('active');
                    const answer = item.querySelector('.faq-answer');
                    if (answer) answer.style.maxHeight = answer.scrollHeight + "px";
                }
            });
        });
    }

    // Lightbox Logic for Hero Images
    const lightboxModal = document.getElementById('image-lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.querySelector('.lightbox-close');
    const heroStills = document.querySelectorAll('.hero-right .still');

    if (lightboxModal && heroStills.length > 0) {
        heroStills.forEach(img => {
            img.addEventListener('click', () => {
                lightboxImg.src = img.src;
                lightboxModal.classList.add('show');
            });
        });

        lightboxClose.addEventListener('click', () => {
            lightboxModal.classList.remove('show');
        });

        lightboxModal.addEventListener('click', (e) => {
            if (e.target === lightboxModal) {
                lightboxModal.classList.remove('show');
            }
        });
    }

});
