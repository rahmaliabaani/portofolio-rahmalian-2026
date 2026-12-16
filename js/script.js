document.addEventListener('DOMContentLoaded', () => {
    
    // --- Mobile Navigation Toggle ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            
            // Animate hamburger to X
            const spans = hamburger.querySelectorAll('span');
            if (navLinks.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(5px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    }

    // Close mobile nav when a link is clicked
    const navItems = document.querySelectorAll('.nav-links a');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                hamburger.click();
            }
        });
    });

    // --- Active Navigation Link on Scroll ---
    const sections = document.querySelectorAll('section');
    
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${current}`) {
                item.classList.add('active');
            }
        });
    });

    // --- Fade-in Animation on Scroll ---
    const fadeElements = document.querySelectorAll('.service-card, .timeline-item, .project-card, .skill-group, .section-header, .about-visual, .about-content, .hero-content > *, .hero-visual, .contact-card, .services-header, .timeline-container, .projects-grid, .skills-layout, .contact-grid');
    
    // Initial class addition
    fadeElements.forEach(el => {
        el.classList.add('fade-in');
    });

    const appearOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('appear');
                observer.unobserve(entry.target);
            }
        });
    }, appearOptions);

    fadeElements.forEach(el => {
        appearOnScroll.observe(el);
    });

    // --- Project Detail Modal ---
    const modal = document.getElementById('project-modal');
    const modalBody = document.getElementById('modal-body');
    const closeBtn = document.querySelector('.close-modal');
    const detailBtns = document.querySelectorAll('.btn-detail');

    const projectDetails = {
        1: {
            title: "Website Profil dan Publikasi BAPPELITBANGDA",
            overview: "Website profil dan publikasi informasi untuk kebutuhan penyajian informasi organisasi BAPPELITBANGDA. Bertujuan untuk mendigitalkan penyampaian informasi kepada publik secara terstruktur.",
            contribution: "Terlibat dalam perancangan antarmuka dan penyusunan rancangan website sebagai bagian dari peran System Analyst, memastikan kebutuhan pengguna terakomodasi dalam desain akhir.",
            technology: "Laravel, HTML, CSS, JavaScript",
            features: "Publikasi informasi, profil organisasi, responsif desain.",
            link: "[PLACEHOLDER_GITHUB_URL]"
        },
        2: {
            title: "Web App Resensi Buku",
            overview: "Aplikasi berbasis web untuk mengelola dan menampilkan informasi serta resensi buku. Dibangun untuk memudahkan pengguna dalam mencari ulasan buku sebelum membaca.",
            contribution: "Pengembangan antarmuka pengguna dan integrasi logika dasar menggunakan framework Laravel.",
            technology: "Laravel, PHP, CSS, MySQL",
            features: "Manajemen data buku, tampilan resensi, pencarian.",
            link: "[PLACEHOLDER_GITHUB_URL]"
        },
        3: {
            title: "Website Company GYM",
            overview: "Website company profile untuk menampilkan informasi dan layanan sebuah tempat kebugaran, membantu menarik calon member baru melalui presentasi visual yang menarik.",
            contribution: "Pengembangan front-end menggunakan framework Materialize CSS untuk mencapai desain yang responsif dan modern.",
            technology: "HTML, CSS, Materialize CSS",
            features: "Tampilan paket layanan, profil instruktur, halaman kontak.",
            link: "[PLACEHOLDER_GITHUB_URL]"
        },
        4: {
            title: "Web App Laundry",
            overview: "Aplikasi berbasis web yang dikembangkan untuk mendukung pengelolaan layanan laundry, mencatat transaksi, dan memantau status cucian.",
            contribution: "Pengembangan sistem menggunakan PHP native dan Bootstrap untuk antarmuka yang ramah pengguna.",
            technology: "PHP, Bootstrap, MySQL",
            features: "Pencatatan transaksi, status pesanan, manajemen pelanggan.",
            link: "[PLACEHOLDER_GITHUB_URL]"
        }
    };

    if (modal && closeBtn) {
        detailBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const projectId = e.target.getAttribute('data-project');
                const data = projectDetails[projectId];
                
                if (data) {
                    modalBody.innerHTML = `
                        <div class="modal-body-content">
                            <h3>${data.title}</h3>
                            <div class="modal-section">
                                <h4>Gambaran Proyek</h4>
                                <p>${data.overview}</p>
                            </div>
                            <div class="modal-section">
                                <h4>Kontribusi</h4>
                                <p>${data.contribution}</p>
                            </div>
                            <div class="modal-section">
                                <h4>Teknologi</h4>
                                <p>${data.technology}</p>
                            </div>
                            <div class="modal-section">
                                <h4>Fitur Utama</h4>
                                <p>${data.features}</p>
                            </div>
                            <div class="modal-section" style="margin-top: 1.5rem;">
                                <a href="${data.link}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Lihat Repository GitHub</a>
                            </div>
                        </div>
                    `;
                    modal.style.display = 'block';
                    // Trigger reflow
                    void modal.offsetWidth;
                    modal.classList.add('show');
                    document.body.style.overflow = 'hidden'; // Prevent background scroll
                }
            });
        });

        const closeModal = () => {
            modal.classList.remove('show');
            setTimeout(() => {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }, 300);
        };

        closeBtn.addEventListener('click', closeModal);

        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });
        
        // Handle Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('show')) {
                closeModal();
            }
        });
    }
});
