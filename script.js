        // Theme toggle
        function toggleTheme() {
            const body = document.body;
            const isDark = body.classList.contains('dark-mode');
            
            if (isDark) {
                body.classList.remove('dark-mode');
                body.classList.add('light-mode');
                localStorage.setItem('theme', 'light');
                updateThemeStyles(false);
            } else {
                body.classList.remove('light-mode');
                body.classList.add('dark-mode');
                localStorage.setItem('theme', 'dark');
                updateThemeStyles(true);
            }
        }

        function updateThemeStyles(isDark) {
            const navbar = document.getElementById('navbar');
            const navBrand = document.getElementById('nav-brand');
            const blob1 = document.getElementById('blob1');
            const blob2 = document.getElementById('blob2');
            const themeToggle = document.querySelector('.theme-toggle');
            const themeIcon = document.getElementById('theme-icon');
            
            if (isDark) {
                blob1.classList.remove('bg-blue-200');
                blob1.classList.add('bg-blue-900');
                blob2.classList.remove('bg-red-200');
                blob2.classList.add('bg-red-900');
                themeToggle.style.backgroundColor = '#1f2937';
                themeToggle.style.color = '#fde047';
                themeIcon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path>';
            } else {
                blob1.classList.remove('bg-blue-900');
                blob1.classList.add('bg-blue-200');
                blob2.classList.remove('bg-red-900');
                blob2.classList.add('bg-red-200');
                themeToggle.style.backgroundColor = '#ffffff';
                themeToggle.style.color = '#1f2937';
                themeIcon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>';
            }
            
            updateNavStyles(window.scrollY > 50);
        }

        // Load saved theme on page load
        window.addEventListener('DOMContentLoaded', () => {
            const savedTheme = localStorage.getItem('theme');
            if (savedTheme === 'dark') {
                document.body.classList.remove('light-mode');
                document.body.classList.add('dark-mode');
                updateThemeStyles(true);
            }
        });

        // Scroll to section
        function scrollToSection(sectionId) {
            const element = document.getElementById(sectionId);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }

        // Mobile menu toggle
        function toggleMobileMenu() {
            const mobileNav = document.getElementById('mobile-nav');
            const menuIcon = document.getElementById('menu-icon');
            const closeIcon = document.getElementById('close-icon');
            
            if (mobileNav.classList.contains('open')) {
                mobileNav.classList.remove('open');
                menuIcon.classList.remove('hidden');
                closeIcon.classList.add('hidden');
            } else {
                mobileNav.classList.add('open');
                menuIcon.classList.add('hidden');
                closeIcon.classList.remove('hidden');
            }
        }

        // Navbar scroll effect
        window.addEventListener('scroll', () => {
            const navbar = document.getElementById('navbar');
            const isScrolled = window.scrollY > 50;
            updateNavStyles(isScrolled);
        });

        function updateNavStyles(isScrolled) {
            const navbar = document.getElementById('navbar');
            const isDark = document.body.classList.contains('dark-mode');
            
            if (isScrolled) {
                navbar.classList.add('nav-blur', 'shadow-md');
                if (isDark) {
                    navbar.style.backgroundColor = 'rgba(17, 24, 39, 0.95)';
                } else {
                    navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
                }
            } else {
                navbar.classList.remove('shadow-md');
                navbar.style.backgroundColor = 'transparent';
            }
        }

        // Timeline expand
        function toggleExpand(day) {
            const expandable = document.getElementById(`expand-${day}`);
            expandable.classList.toggle('open');
        }

        // Company journal data
        const companies = [
            {
                name: 'UP Cebu – Business Incubator for Information Technology',
                date: 'November 12, 2025',
                facilitator: 'Jason Nieve – Incubator Manager',
                overview: 'The UP Cebu Business Incubator serves as a nurturing ground for startup innovation and entrepreneurship. This facility provides comprehensive support for emerging tech businesses through mentorship programs, business planning assistance, and access to the UP Cebu Fablab. The incubator plays a crucial role in transforming innovative ideas into viable business ventures, offering resources and guidance to aspiring entrepreneurs in the technology sector.',
                observations: [
                    'State-of-the-art fabrication laboratory equipped with modern prototyping tools',
                    'Structured mentorship program connecting startups with industry experts',
                    'Collaborative workspace fostering innovation and knowledge sharing',
                    'Integration of academic research with practical business applications',
                    'Strong emphasis on sustainable business models and scalability'
                ],
                learnings: [
                    'Understanding the startup ecosystem and the importance of incubation support',
                    'Learning about the business planning process from ideation to execution',
                    'Recognizing the value of mentorship in entrepreneurial success',
                    'Appreciating the role of collaboration between academia and industry',
                    'Gaining insights into innovation support mechanisms and resource allocation'
                ],
                color: 'blue'
            },
            {
                name: 'RIVAN IT Cebu',
                date: 'November 13, 2025',
                facilitator: 'Anton Diego H. Lim',
                overview: 'RIVAN IT Cebu is a leading cybersecurity and network engineering company specializing in enterprise-level security solutions. The company focuses on protecting digital infrastructure through advanced cybersecurity measures, network design, and professional IT services. As a Cisco partner, RIVAN IT provides cutting-edge solutions and training opportunities for IT professionals seeking to specialize in network security and infrastructure management.',
                observations: [
                    'Professional cybersecurity operations center with real-time threat monitoring',
                    'Hands-on demonstrations using Cisco networking equipment and tools',
                    'Comprehensive approach to network design and security implementation',
                    'Strong emphasis on industry certifications and professional development',
                    'Client-focused service delivery model with proactive security measures'
                ],
                learnings: [
                    'Understanding cybersecurity fundamentals and threat landscape',
                    'Gaining practical knowledge of network engineering and Cisco technologies',
                    'Learning about various IT career specializations in security and networking',
                    'Recognizing the importance of continuous learning and certifications in IT',
                    'Appreciating the professional growth opportunities in cybersecurity'
                ],
                color: 'red'
            },
            {
                name: 'Dynata Philippines Inc.',
                date: 'November 13, 2025',
                facilitator: 'Kevin Lou',
                overview: 'Dynata Philippines is a global leader in data collection and consumer insights, specializing in market research and data analytics. The company provides high-quality data solutions that enable businesses to make informed, data-driven decisions. Through sophisticated analytics platforms and rigorous quality control processes, Dynata helps organizations understand consumer behavior, market trends, and emerging opportunities across various industries.',
                observations: [
                    'Advanced data analytics platforms processing large-scale consumer information',
                    'Rigorous quality assurance processes ensuring research accuracy',
                    'Diverse range of market research methodologies and tools',
                    'Global operations with local expertise and cultural understanding',
                    'Strong focus on data privacy, ethics, and regulatory compliance'
                ],
                learnings: [
                    'Understanding the importance of data analytics in business decision-making',
                    'Learning about market research methodologies and consumer insights',
                    'Recognizing the critical role of research accuracy and data quality',
                    'Appreciating the ethical considerations in data collection and analysis',
                    'Gaining insights into career opportunities in data analytics and research'
                ],
                color: 'purple'
            },
            {
                name: 'Mata Technologies Inc.',
                date: 'November 14, 2025',
                facilitator: 'Kertinel Andre C. Tantuan',
                overview: 'Mata Technologies is an innovative company at the forefront of virtual reality and 360° digital mapping technology. Specializing in immersive virtual tours for tourism and real estate sectors, Mata Technologies creates engaging digital experiences that allow users to explore locations remotely. The company leverages cutting-edge VR technology and digital visualization techniques to transform how people interact with spaces, offering powerful marketing and exploration tools for various industries.',
                observations: [
                    'State-of-the-art VR equipment and 360° camera systems',
                    'Impressive portfolio of virtual tours spanning tourism and real estate',
                    'Sophisticated software for processing and rendering immersive experiences',
                    'Creative approach to storytelling through digital visualization',
                    'Growing market demand for virtual tour solutions across industries'
                ],
                learnings: [
                    'Understanding VR technology applications beyond gaming and entertainment',
                    'Learning about 360° mapping and digital visualization techniques',
                    'Recognizing the innovation potential in immersive technology',
                    'Appreciating the practical business applications of VR in tourism and real estate',
                    'Gaining insights into emerging tech trends and future opportunities'
                ],
                color: 'green'
            },
            {
                name: 'T.A.R.S.I.E.R. 117',
                date: 'November 15, 2025',
                facilitator: 'N/A',
                overview: 'T.A.R.S.I.E.R. 117 (Tactical Assistance and Rescue Support for Incidents and Emergency Response) is a comprehensive emergency response system based in Bohol. This facility serves as a critical hub for disaster management, public safety, and emergency services coordination. Utilizing advanced communication technology and rapid response protocols, T.A.R.S.I.E.R. 117 plays a vital role in ensuring community safety and efficient emergency response across the region.',
                observations: [
                    'Integrated emergency communication and dispatch system',
                    'Well-coordinated rapid response protocols and procedures',
                    'Advanced technology supporting disaster management operations',
                    'Dedicated team trained in various emergency scenarios',
                    'Strong community partnerships and public safety initiatives'
                ],
                learnings: [
                    'Understanding emergency response systems and disaster management protocols',
                    'Learning about communication technology in public safety operations',
                    'Recognizing the importance of coordination in emergency services',
                    'Appreciating technology\'s role in community safety and protection',
                    'Gaining awareness of career opportunities in emergency response technology'
                ],
                color: 'orange'
            }
        ];

        // Select company and show detail
        function selectCompany(index) {
            const company = companies[index];
            const detailSection = document.getElementById('company-detail');
            const isDark = document.body.classList.contains('dark-mode');
            
            const bgColor = {
                blue: isDark ? 'bg-blue-950' : 'bg-blue-50',
                red: isDark ? 'bg-red-950' : 'bg-red-50',
                purple: isDark ? 'bg-purple-950' : 'bg-purple-50',
                green: isDark ? 'bg-green-950' : 'bg-green-50',
                orange: isDark ? 'bg-orange-950' : 'bg-orange-50'
            }[company.color];

            const textColor = isDark ? 'text-gray-100' : 'text-gray-800';
            const subtextColor = isDark ? 'text-gray-300' : 'text-gray-700';
            
            detailSection.innerHTML = `
                <div class="${bgColor} p-8 border-b ${isDark ? 'border-gray-700' : 'border-gray-200'}">
                    <h3 class="text-3xl ${textColor} mb-4">${company.name}</h3>
                    <div class="grid md:grid-cols-2 gap-4">
                        <div class="flex items-center gap-2 ${subtextColor}">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                            </svg>
                            <span>Date Visited: ${company.date}</span>
                        </div>
                        <div class="flex items-center gap-2 ${subtextColor}">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                            </svg>
                            <span>Facilitator: ${company.facilitator}</span>
                        </div>
                    </div>
                </div>

                <div class="p-8 space-y-8">
                    <div>
                        <div class="flex items-center gap-2 mb-4">
                            <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                            </svg>
                            <h4 class="text-2xl ${textColor}">Company Overview</h4>
                        </div>
                        <p class="${subtextColor} leading-relaxed">${company.overview}</p>
                    </div>

                    <div>
                        <div class="flex items-center gap-2 mb-4">
                            <svg class="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                            </svg>
                            <h4 class="text-2xl ${textColor}">Observations</h4>
                        </div>
                        <ul class="space-y-3">
                            ${company.observations.map(obs => `
                                <li class="flex items-start gap-3 ${subtextColor}">
                                    <span class="text-purple-600 mt-1">•</span>
                                    <span>${obs}</span>
                                </li>
                            `).join('')}
                        </ul>
                    </div>

                    <div>
                        <div class="flex items-center gap-2 mb-4">
                            <svg class="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
                            </svg>
                            <h4 class="text-2xl ${textColor}">Learnings</h4>
                        </div>
                        <ul class="space-y-3">
                            ${company.learnings.map(learning => `
                                <li class="flex items-start gap-3 ${subtextColor}">
                                    <span class="text-amber-600 mt-1">•</span>
                                    <span>${learning}</span>
                                </li>
                            `).join('')}
                        </ul>
                    </div>
                </div>
            `;
            
            detailSection.classList.remove('hidden');
            detailSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }

        // Heart toggle
        let heartFilled = false;
        function toggleHeart() {
            const heartIcon = document.getElementById('heart-icon');
            heartFilled = !heartFilled;
            
            if (heartFilled) {
                heartIcon.classList.add('filled');
                heartIcon.setAttribute('fill', 'currentColor');
            } else {
                heartIcon.classList.remove('filled');
                heartIcon.setAttribute('fill', 'none');
            }
        }