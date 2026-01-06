// CSE211_FinalProject_group[07]_HomepageScript
/**
STUDENT ASSIGNMENT: Ibrahim Khalid
Task: Create EventManager class (ES6), implement event filtering/search functionality
Deliverables: Event card DOM manipulation, search input event listeners, interactive features testing
Date: January 2, 2026
*/

/**
 * Index Page JavaScript - EduConnect Homepage
 * Handles event management, search functionality, and interactive features
 * Date: January 2, 2026
 */

// ========== EVENT MANAGER CLASS ==========
class EventManager {
    constructor() {
        this.events = [];
        this.filteredEvents = [];
        this.currentFilters = {
            type: [],
            priceRange: 500,
            month: ''
        };
        this.init();
    }

    init() {
        this.loadEvents();
        this.setupEventListeners();
        this.renderEvents();
        this.updateStatistics();
        this.setupCustomEventListeners();
    }

    setupCustomEventListeners() {
        // Listen for authentication success
        document.addEventListener('authSuccess', (e) => {
            console.log('EventManager: Authentication successful', e.detail);
            // Example: Unlock premium events if we had any
            alert(`Welcome! You have successfully ${e.detail.type === 'signup' ? 'signed up' : 'logged in'}.`);
        });
    }

    loadEvents() {
        // Sample event data - in a real app, this would come from an API
        this.events = [
            {
                id: 1,
                title: 'Web Development Bootcamp',
                date: '2026-02-15',
                location: 'Tech Hub, Building A - Room 301',
                cost: 150,
                type: 'workshop',
                duration: '3 days',
                description: 'Intensive hands-on workshop covering HTML5, CSS3, JavaScript, and responsive design.',
                image: 'pages/images/web-development.png'
            },
            {
                id: 2,
                title: 'AI & Machine Learning Seminar',
                date: '2026-02-22',
                location: 'Innovation Center, Hall B',
                cost: 200,
                type: 'seminar',
                duration: '2 days',
                description: 'Explore the fundamentals of artificial intelligence and machine learning.',
                image: 'pages/images/ai.png'
            },
            {
                id: 3,
                title: 'Cybersecurity Essentials Conference',
                date: '2026-03-05',
                location: 'Conference Center, Main Auditorium',
                cost: 300,
                type: 'conference',
                duration: '3 days',
                description: 'Comprehensive conference on network security, ethical hacking, and data protection.',
                image: 'pages/images/cybersec.png'
            },
            {
                id: 4,
                title: 'Data Science & Analytics Workshop',
                date: '2026-03-12',
                location: 'Research Lab, Building C - Floor 2',
                cost: 175,
                type: 'workshop',
                duration: '2 days',
                description: 'Learn data visualization, statistical analysis, and predictive modeling.',
                image: 'pages/images/datascience.png'
            },
            {
                id: 5,
                title: 'Mobile App Development Seminar',
                date: '2026-03-20',
                location: 'Digital Learning Center, Studio 5',
                cost: 225,
                type: 'seminar',
                duration: '4 days',
                description: 'Build native mobile apps for iOS and Android.',
                image: 'pages/images/mobileapp.png'
            }
        ];
        this.filteredEvents = [...this.events];
    }

    setupEventListeners() {
        // Search functionality
        const searchForm = document.getElementById('searchForm');
        const searchInput = document.getElementById('searchInput');

        if (searchForm) {
            searchForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.searchEvents(searchInput.value);
            });
        }

        // Filter functionality
        const filterForm = document.getElementById('filterForm');
        if (filterForm) {
            filterForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.applyFilters();
            });

            // Event type checkboxes
            const eventTypeCheckboxes = filterForm.querySelectorAll('input[name="eventType"]');
            eventTypeCheckboxes.forEach(checkbox => {
                checkbox.addEventListener('change', () => this.updateFilters());
            });

            // Price range slider
            const priceRange = document.getElementById('priceRange');
            const priceValue = document.getElementById('priceValue');
            if (priceRange && priceValue) {
                priceRange.addEventListener('input', (e) => {
                    priceValue.textContent = e.target.value;
                    this.currentFilters.priceRange = parseInt(e.target.value);
                    this.applyFilters();
                });
            }

            // Month select
            const monthSelect = document.getElementById('monthSelect');
            if (monthSelect) {
                monthSelect.addEventListener('change', (e) => {
                    this.currentFilters.month = e.target.value;
                    this.applyFilters();
                });
            }
        }

        // Clear filters
        const clearButton = document.querySelector('.btn-reset');
        if (clearButton) {
            clearButton.addEventListener('click', () => this.clearFilters());
        }
    }

    searchEvents(query) {
        if (!query.trim()) {
            this.filteredEvents = [...this.events];
        } else {
            const searchTerm = query.toLowerCase();
            this.filteredEvents = this.events.filter(event =>
                event.title.toLowerCase().includes(searchTerm) ||
                event.description.toLowerCase().includes(searchTerm) ||
                event.location.toLowerCase().includes(searchTerm)
            );
        }
        this.renderEvents();
    }

    updateFilters() {
        const eventTypeCheckboxes = document.querySelectorAll('input[name="eventType"]:checked');
        this.currentFilters.type = Array.from(eventTypeCheckboxes).map(cb => cb.value);
        this.applyFilters();
    }

    applyFilters() {
        this.filteredEvents = this.events.filter(event => {
            // Type filter
            if (this.currentFilters.type.length > 0 && !this.currentFilters.type.includes(event.type)) {
                return false;
            }

            // Price filter
            if (event.cost > this.currentFilters.priceRange) {
                return false;
            }

            // Month filter
            if (this.currentFilters.month && this.currentFilters.month !== '') {
                const eventMonth = new Date(event.date).toLocaleDateString('en-US', { month: 'long' }).toLowerCase();
                if (eventMonth !== this.currentFilters.month) {
                    return false;
                }
            }

            return true;
        });

        this.renderEvents();
    }

    clearFilters() {
        // Reset checkboxes
        const checkboxes = document.querySelectorAll('input[name="eventType"]');
        checkboxes.forEach(cb => cb.checked = false);

        // Reset price range
        const priceRange = document.getElementById('priceRange');
        const priceValue = document.getElementById('priceValue');
        if (priceRange && priceValue) {
            priceRange.value = 500;
            priceValue.textContent = '500';
        }

        // Reset month select
        const monthSelect = document.getElementById('monthSelect');
        if (monthSelect) {
            monthSelect.value = '';
        }

        // Reset filters
        this.currentFilters = {
            type: [],
            priceRange: 500,
            month: ''
        };

        this.filteredEvents = [...this.events];
        this.renderEvents();
    }

    renderEvents() {
        const eventListings = document.querySelector('.event-listings');
        if (!eventListings) return;

        // Clear existing events (keep the header and featured image)
        const existingCards = eventListings.querySelectorAll('.event-card');
        existingCards.forEach(card => card.remove());

        // Insert events before the featured image
        const featuredImage = eventListings.querySelector('.featured-image');
        const insertBefore = featuredImage || null;

        this.filteredEvents.forEach(event => {
            const eventCard = this.createEventCard(event);
            eventListings.insertBefore(eventCard, insertBefore);
        });
    }

    createEventCard(event) {
        const card = document.createElement('article');
        card.className = 'event-card';

        card.innerHTML = `
            <img src="${event.image}" alt="${event.title}" title="${event.description}">
            <div class="event-content">
                <h3>${event.title}</h3>
                <dl class="event-details">
                    <dt>Date:</dt>
                    <dd><time datetime="${event.date}">${this.formatDate(event.date)}</time></dd>
                    <dt>Location:</dt>
                    <dd>${event.location}</dd>
                    <dt>Cost:</dt>
                    <dd>$${event.cost}</dd>
                    <dt>Duration:</dt>
                    <dd>${event.duration}</dd>
                </dl>
                <p>${event.description}</p>
                <a href="pages/registration.html" class="btn-primary">View Details</a>
            </div>
        `;

        return card;
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }

    updateStatistics() {
        // Update platform statistics
        const statsElements = {
            totalEvents: document.querySelector('dd:nth-child(2)'), // Total Events
            registeredStudents: document.querySelector('dd:nth-child(4)'), // Registered Students
            upcomingEvents: document.querySelector('dd:nth-child(6)'), // Upcoming Events
            successRate: document.querySelector('dd:nth-child(8)') // Success Rate
        };

        if (statsElements.totalEvents) {
            statsElements.totalEvents.textContent = this.events.length;
        }

        if (statsElements.upcomingEvents) {
            const upcoming = this.events.filter(event => new Date(event.date) > new Date()).length;
            statsElements.upcomingEvents.textContent = upcoming;
        }

        // These would be dynamic in a real app
        if (statsElements.registeredStudents) {
            statsElements.registeredStudents.textContent = '3,542';
        }

        if (statsElements.successRate) {
            statsElements.successRate.textContent = '96%';
        }
    }
}

// ========== INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', () => {
    // Initialize EventManager for homepage
    if (document.querySelector('.event-listings')) {
        new EventManager();
    }

    // Add any additional homepage-specific functionality here
    console.log('EduConnect Homepage JavaScript loaded successfully');
});