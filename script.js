// Simple Dynamic Features for AI Heritage Solutions
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all features
    initNavigation();
    initCounterAnimations();
    initTempleDirectory();
    initLiveMonitoring();
    initContactForm();
    initScrollEffects();
});

// Simple Dynamic Features for AI Heritage Solutions
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all features
    initNavigation();
    initCounterAnimations();
    initTempleDirectory();
    initLiveMonitoring();
    initContactForm();
    initScrollEffects();
    initCalendar();
    initLiveUpdates();
});

// Calendar functionality
function initCalendar() {
    const calendarGrid = document.getElementById('calendarGrid');
    const currentMonthElement = document.getElementById('currentMonth');
    const prevMonthBtn = document.getElementById('prevMonth');
    const nextMonthBtn = document.getElementById('nextMonth');
    const templeSelect = document.getElementById('templeSelect');
    const timeSlots = document.getElementById('timeSlots');
    
    let currentDate = new Date();
    let selectedDate = null;
    
    // Crowd prediction data for different temples
    const crowdData = {
        tirumala: {
            name: 'Tirumala Temple',
            predictions: generateCrowdPredictions()
        },
        golden: {
            name: 'Golden Temple',
            predictions: generateCrowdPredictions()
        },
        kashi: {
            name: 'Kashi Vishwanath',
            predictions: generateCrowdPredictions()
        },
        meenakshi: {
            name: 'Meenakshi Amman',
            predictions: generateCrowdPredictions()
        }
    };
    
    function generateCrowdPredictions() {
        const predictions = {};
        const today = new Date();
        
        for (let i = 0; i < 90; i++) {
            const date = new Date(today);
            date.setDate(today.getDate() + i);
            const dateKey = date.toISOString().split('T')[0];
            
            // Generate realistic crowd predictions
            const dayOfWeek = date.getDay();
            const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
            const isFestival = Math.random() < 0.1; // 10% chance of festival
            
            let baseCrowd = isWeekend ? 0.6 : 0.4;
            if (isFestival) baseCrowd = 0.9;
            
            const variation = (Math.random() - 0.5) * 0.3;
            const crowdLevel = Math.max(0.1, Math.min(1, baseCrowd + variation));
            
            predictions[dateKey] = {
                level: crowdLevel,
                category: getCrowdCategory(crowdLevel),
                hourly: generateHourlyPredictions(crowdLevel, isWeekend, isFestival)
            };
        }
        
        return predictions;
    }
    
    function generateHourlyPredictions(baseLevel, isWeekend, isFestival) {
        const hourly = {};
        const peakHours = isWeekend ? [10, 11, 12, 13, 14, 15, 16] : [9, 10, 11, 12, 13, 14, 15, 16];
        
        for (let hour = 6; hour <= 22; hour++) {
            let hourLevel = baseLevel * 0.3; // Base level
            
            if (peakHours.includes(hour)) {
                hourLevel = baseLevel * (isFestival ? 1.2 : 1.0);
            }
            
            // Add some randomness
            hourLevel += (Math.random() - 0.5) * 0.2;
            hourLevel = Math.max(0.1, Math.min(1, hourLevel));
            
            hourly[hour] = {
                level: hourLevel,
                category: getCrowdCategory(hourLevel)
            };
        }
        
        return hourly;
    }
    
    function getCrowdCategory(level) {
        if (level < 0.3) return 'low';
        if (level < 0.6) return 'moderate';
        if (level < 0.8) return 'high';
        return 'peak';
    }
    
    function renderCalendar() {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const startDate = new Date(firstDay);
        startDate.setDate(startDate.getDate() - firstDay.getDay());
        
        const monthNames = [
            'January', 'February', 'March', 'April', 'May', 'June',
            'July', 'August', 'September', 'October', 'November', 'December'
        ];
        
        currentMonthElement.textContent = `${monthNames[month]} ${year}`;
        
        calendarGrid.innerHTML = '';
        
        // Add day headers
        const dayHeaders = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        dayHeaders.forEach(day => {
            const dayHeader = document.createElement('div');
            dayHeader.className = 'calendar-day-header';
            dayHeader.textContent = day;
            calendarGrid.appendChild(dayHeader);
        });
        
        // Add calendar days
        const currentTemple = templeSelect.value;
        const predictions = crowdData[currentTemple].predictions;
        
        for (let i = 0; i < 42; i++) {
            const date = new Date(startDate);
            date.setDate(startDate.getDate() + i);
            
            const dayElement = document.createElement('div');
            dayElement.className = 'calendar-day';
            
            const dateKey = date.toISOString().split('T')[0];
            const prediction = predictions[dateKey];
            
            if (prediction) {
                dayElement.classList.add(prediction.category);
            }
            
            dayElement.innerHTML = `
                <div class="calendar-day-number">${date.getDate()}</div>
                <div class="calendar-day-crowd">${prediction ? Math.round(prediction.level * 100) + '%' : ''}</div>
            `;
            
            dayElement.addEventListener('click', () => {
                if (prediction) {
                    selectedDate = date;
                    renderTimeSlots(prediction.hourly);
                    updateSelectedDay();
                }
            });
            
            calendarGrid.appendChild(dayElement);
        }
    }
    
    function renderTimeSlots(hourlyPredictions) {
        timeSlots.innerHTML = '';
        
        for (let hour = 6; hour <= 22; hour++) {
            const prediction = hourlyPredictions[hour];
            if (prediction) {
                const timeSlot = document.createElement('div');
                timeSlot.className = `time-slot ${prediction.category}`;
                
                const timeString = hour < 12 ? `${hour}:00 AM` : `${hour - 12}:00 PM`;
                if (hour === 12) timeString = '12:00 PM';
                if (hour === 0) timeString = '12:00 AM';
                
                timeSlot.innerHTML = `
                    <div class="time-slot-time">${timeString}</div>
                    <div class="time-slot-crowd">${Math.round(prediction.level * 100)}%</div>
                `;
                
                timeSlots.appendChild(timeSlot);
            }
        }
    }
    
    function updateSelectedDay() {
        document.querySelectorAll('.calendar-day').forEach(day => {
            day.classList.remove('selected');
        });
    }
    
    // Event listeners
    prevMonthBtn.addEventListener('click', () => {
        currentDate.setMonth(currentDate.getMonth() - 1);
        renderCalendar();
    });
    
    nextMonthBtn.addEventListener('click', () => {
        currentDate.setMonth(currentDate.getMonth() + 1);
        renderCalendar();
    });
    
    templeSelect.addEventListener('change', () => {
        renderCalendar();
        if (selectedDate) {
            const dateKey = selectedDate.toISOString().split('T')[0];
            const currentTemple = templeSelect.value;
            const prediction = crowdData[currentTemple].predictions[dateKey];
            if (prediction) {
                renderTimeSlots(prediction.hourly);
            }
        }
    });
    
    // Initial render
    renderCalendar();
}

// Live updates functionality
function initLiveUpdates() {
    const updatesFeed = document.querySelector('.updates-feed');
    
    // Sample live updates
    const liveUpdates = [
        {
            time: 'Just Now',
            title: 'Tirumala Temple Crowd Management Update',
            content: 'AI system successfully predicted peak hours and optimized queue management. Wait time reduced by 25%.',
            status: 'success'
        },
        {
            time: '2 minutes ago',
            title: 'Golden Temple Security Alert',
            content: 'Facial recognition system detected unauthorized access attempt. Security team alerted immediately.',
            status: 'warning'
        },
        {
            time: '5 minutes ago',
            title: 'Kashi Vishwanath Visitor Count',
            content: 'Current visitor count: 3,247. Predicted peak at 2:00 PM with 4,500+ visitors expected.',
            status: 'info'
        },
        {
            time: '10 minutes ago',
            title: 'Meenakshi Amman Temple Update',
            content: 'New AI model deployed for better crowd prediction accuracy. Testing shows 95% accuracy rate.',
            status: 'success'
        },
        {
            time: '15 minutes ago',
            title: 'System Maintenance Complete',
            content: 'All AI monitoring systems updated and running optimally. Enhanced security features activated.',
            status: 'success'
        }
    ];
    
    function addLiveUpdate(update) {
        const updateElement = document.createElement('div');
        updateElement.className = 'update-item';
        updateElement.innerHTML = `
            <div class="update-time">${update.time}</div>
            <div class="update-content">
                <h4>${update.title}</h4>
                <p>${update.content}</p>
            </div>
            <div class="update-status ${update.status}">${update.status.charAt(0).toUpperCase() + update.status.slice(1)}</div>
        `;
        
        updatesFeed.insertBefore(updateElement, updatesFeed.firstChild);
        
        // Remove old updates if there are too many
        const updates = updatesFeed.querySelectorAll('.update-item');
        if (updates.length > 10) {
            updatesFeed.removeChild(updates[updates.length - 1]);
        }
    }
    
    // Simulate live updates every 30 seconds
    setInterval(() => {
        const randomUpdates = [
            {
                time: 'Just Now',
                title: 'AI System Performance Update',
                content: 'All monitoring systems running at 99.8% uptime. Crowd prediction accuracy maintained at 96%.',
                status: 'success'
            },
            {
                time: 'Just Now',
                title: 'Visitor Flow Optimization',
                content: 'Queue management system automatically adjusted entry gates based on real-time crowd density.',
                status: 'info'
            },
            {
                time: 'Just Now',
                title: 'Security Monitoring Alert',
                content: 'Facial recognition system processed 1,247 visitors in the last hour with 100% accuracy.',
                status: 'success'
            },
            {
                time: 'Just Now',
                title: 'Predictive Analytics Update',
                content: 'Machine learning model updated with latest visitor patterns. New predictions available.',
                status: 'info'
            }
        ];
        
        const randomUpdate = randomUpdates[Math.floor(Math.random() * randomUpdates.length)];
        addLiveUpdate(randomUpdate);
    }, 30000);
    
    // Initial updates
    liveUpdates.forEach(update => {
        addLiveUpdate(update);
    });
}

// Navigation functionality
function initNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Mobile menu toggle
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetSection = document.querySelector(href);
                if (targetSection) {
                    targetSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                    
                    // Close mobile menu if open
                    if (navMenu.classList.contains('active')) {
                        hamburger.classList.remove('active');
                        navMenu.classList.remove('active');
                    }
                }
            }
        });
    });

    // Active navigation highlighting
    window.addEventListener('scroll', () => {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
}

// Counter animations for hero stats
function initCounterAnimations() {
    const counters = document.querySelectorAll('.stat-number[data-target]');
    
    const animateCounter = (counter) => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000; // 2 seconds
        const increment = target / (duration / 16); // 60fps
        let current = 0;

        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };

        updateCounter();
    };

    // Start counter animation when hero section is visible
    const heroSection = document.querySelector('.hero');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                counters.forEach(counter => {
                    animateCounter(counter);
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    if (heroSection) {
        observer.observe(heroSection);
    }
}

// Temple directory with filtering
function initTempleDirectory() {
    const templesGrid = document.getElementById('templesGrid');
    const filterButtons = document.querySelectorAll('.filter-btn');

    // Temple data with real images
    const templeData = [
        {
            name: "Tirumala Temple",
            location: "Tirupati, Andhra Pradesh",
            description: "One of the most visited temples in the world, dedicated to Lord Venkateswara.",
            image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400&h=300&fit=crop",
            visitors: "50,000+",
            region: "south",
            rating: "Excellent"
        },
        {
            name: "Golden Temple",
            location: "Amritsar, Punjab",
            description: "The holiest Gurdwara of Sikhism, known for its beautiful golden architecture.",
            image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400&h=300&fit=crop",
            visitors: "100,000+",
            region: "north",
            rating: "Excellent"
        },
        {
            name: "Kashi Vishwanath",
            location: "Varanasi, Uttar Pradesh",
            description: "One of the most famous Hindu temples dedicated to Lord Shiva.",
            image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400&h=300&fit=crop",
            visitors: "30,000+",
            region: "north",
            rating: "Good"
        },
        {
            name: "Meenakshi Amman Temple",
            location: "Madurai, Tamil Nadu",
            description: "Ancient temple dedicated to Goddess Meenakshi and Lord Sundareswarar.",
            image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400&h=300&fit=crop",
            visitors: "25,000+",
            region: "south",
            rating: "Good"
        },
        {
            name: "Jagannath Temple",
            location: "Puri, Odisha",
            description: "Famous temple dedicated to Lord Jagannath, part of Char Dham pilgrimage.",
            image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400&h=300&fit=crop",
            visitors: "20,000+",
            region: "east",
            rating: "Good"
        },
        {
            name: "Somnath Temple",
            location: "Gujarat",
            description: "One of the twelve Jyotirlinga shrines of Lord Shiva.",
            image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400&h=300&fit=crop",
            visitors: "15,000+",
            region: "west",
            rating: "Moderate"
        }
    ];

    // Render temples
    function renderTemples(filter = 'all') {
        const filteredTemples = filter === 'all' ? templeData : templeData.filter(temple => temple.region === filter);
        
        templesGrid.innerHTML = filteredTemples.map(temple => `
            <div class="temple-card">
                <img src="${temple.image}" alt="${temple.name}" class="temple-image" onerror="this.src='data:image/svg+xml,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 300\"><rect width=\"400\" height=\"300\" fill=\"%23f0f0f0\"/><text x=\"200\" y=\"150\" text-anchor=\"middle\" fill=\"%23666\" font-family=\"Arial\" font-size=\"16\">Temple Image</text></svg>'">
                <div class="temple-content">
                    <h3 class="temple-name">${temple.name}</h3>
                    <p class="temple-location">${temple.location}</p>
                    <p class="temple-description">${temple.description}</p>
                    <div class="temple-metrics">
                        <div class="metric">
                            <span class="metric-label">Daily Visitors</span>
                            <span class="metric-value">${temple.visitors}</span>
                        </div>
                        <div class="metric">
                            <span class="metric-label">AI Rating</span>
                            <span class="metric-value">${temple.rating}</span>
                        </div>
                    </div>
                    <a href="#" class="temple-link">View Details</a>
                </div>
            </div>
        `).join('');
    }

    // Filter functionality
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            const filter = button.getAttribute('data-filter');
            renderTemples(filter);
        });
    });

    // Initial render
    renderTemples();
}

// Live monitoring updates
function initLiveMonitoring() {
    const monitoringCards = document.querySelectorAll('.monitoring-card');
    
    function updateMonitoringData() {
        monitoringCards.forEach(card => {
            const visitorElement = card.querySelector('.metric-value');
            const waitTimeElement = card.querySelectorAll('.metric-value')[1];
            
            if (visitorElement && waitTimeElement) {
                // Simulate real-time updates
                const currentVisitors = parseInt(visitorElement.textContent.replace(/,/g, ''));
                const variation = Math.floor(Math.random() * 200) - 100;
                const newVisitors = Math.max(1000, currentVisitors + variation);
                
                visitorElement.textContent = newVisitors.toLocaleString();
                
                // Update wait time based on visitor count
                const waitTime = Math.floor(newVisitors / 50);
                waitTimeElement.textContent = `${waitTime} min`;
            }
        });
    }

    // Update every 30 seconds
    setInterval(updateMonitoringData, 30000);
}

// Contact form handling
function initContactForm() {
    const contactForm = document.querySelector('.contact-form form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const name = contactForm.querySelector('input[type="text"]').value;
            const email = contactForm.querySelector('input[type="email"]').value;
            const organization = contactForm.querySelectorAll('input[type="text"]')[1].value;
            const message = contactForm.querySelector('textarea').value;
            
            // Simple validation
            if (!name || !email || !organization || !message) {
                alert('Please fill in all fields.');
                return;
            }
            
            // Simulate form submission
            const submitButton = contactForm.querySelector('button[type="submit"]');
            const originalText = submitButton.textContent;
            
            submitButton.textContent = 'Sending...';
            submitButton.disabled = true;
            
            setTimeout(() => {
                alert('Thank you for your message! We will get back to you soon.');
                contactForm.reset();
                submitButton.textContent = originalText;
                submitButton.disabled = false;
            }, 2000);
        });
    }
}

// Scroll effects
function initScrollEffects() {
    // Navbar background change on scroll
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        }
    });

    // Fade in animation for sections
    const sections = document.querySelectorAll('.section');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
}

// Utility function for smooth animations
function smoothScrollTo(element) {
    element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

// Add some interactive hover effects
document.addEventListener('DOMContentLoaded', function() {
    // Add hover effects to cards
    const cards = document.querySelectorAll('.consulting-card, .app-card, .temple-card, .monitoring-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
            this.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
        });
    });
});