// CSE211_FinalProject_group[07]_EventsPageScript
/**
STUDENT ASSIGNMENT: Ibrahim Khalid 
Task: Implement events page functionality, table sorting, responsive table design
Deliverables: Sortable table with registration links, mobile-responsive features
Date: January 2, 2026
*/

/**
 * Events Page JavaScript - EduConnect Events Listing
 * Handles events table, filtering, and registration links
 * Date: January 2, 2026
 */

// ========== EVENTS PAGE MANAGER CLASS ==========
class EventsPageManager {
    constructor() {
        this.events = [];
        this.filteredEvents = [];
        this.currentSort = { column: 'date', direction: 'asc' };
        this.init();
    }

    init() {
        this.loadEvents();
        this.setupEventListeners();
        this.renderEventsTable();
        this.updateTableCaption();
    }

    loadEvents() {
        // Sample event data - in a real app, this would come from an API
        this.events = [
            {
                id: 1,
                name: 'Web Development Bootcamp',
                date: '2026-02-15',
                location: 'Tech Hub, Building A - Room 301',
                cost: 150,
                type: 'Workshop',
                duration: '3 days'
            },
            {
                id: 2,
                name: 'AI & Machine Learning Seminar',
                date: '2026-02-22',
                location: 'Innovation Center, Hall B',
                cost: 200,
                type: 'Seminar',
                duration: '2 days'
            },
            {
                id: 3,
                name: 'Cybersecurity Essentials Conference',
                date: '2026-03-05',
                location: 'Conference Center, Main Auditorium',
                cost: 300,
                type: 'Conference',
                duration: '3 days'
            },
            {
                id: 4,
                name: 'Data Science & Analytics Workshop',
                date: '2026-03-12',
                location: 'Research Lab, Building C - Floor 2',
                cost: 175,
                type: 'Workshop',
                duration: '2 days'
            },
            {
                id: 5,
                name: 'Mobile App Development Seminar',
                date: '2026-03-20',
                location: 'Digital Learning Center, Studio 5',
                cost: 225,
                type: 'Seminar',
                duration: '4 days'
            },
            {
                id: 6,
                name: 'Cloud Computing Fundamentals',
                date: '2026-03-28',
                location: 'Tech Hub, Building B - Room 205',
                cost: 180,
                type: 'Workshop',
                duration: '2 days'
            },
            {
                id: 7,
                name: 'UX/UI Design Masterclass',
                date: '2026-04-05',
                location: 'Design Studio, Building D - Floor 3',
                cost: 250,
                type: 'Workshop',
                duration: '3 days'
            },
            {
                id: 8,
                name: 'Python Programming Intensive',
                date: '2026-04-12',
                location: 'Computer Lab, Building A - Room 105',
                cost: 200,
                type: 'Workshop',
                duration: '4 days'
            },
            {
                id: 9,
                name: 'DevOps and CI/CD Pipeline',
                date: '2026-04-20',
                location: 'Innovation Center, Room 310',
                cost: 275,
                type: 'Workshop',
                duration: '3 days'
            },
            {
                id: 10,
                name: 'Digital Marketing Strategies',
                date: '2026-04-28',
                location: 'Business Center, Hall A',
                cost: 125,
                type: 'Seminar',
                duration: '2 days'
            },
            {
                id: 11,
                name: 'Agile Project Management',
                date: '2026-05-05',
                location: 'Conference Room, Building C - Floor 1',
                cost: 150,
                type: 'Seminar',
                duration: '2 days'
            },
            {
                id: 12,
                name: 'Blockchain Technology Conference',
                date: '2026-05-15',
                location: 'Main Auditorium, University Center',
                cost: 350,
                type: 'Conference',
                duration: '3 days'
            }
        ];
        this.filteredEvents = [...this.events];
    }

    setupEventListeners() {
        // Table sorting
        const tableHeaders = document.querySelectorAll('.events-table th');
        tableHeaders.forEach((header, index) => {
            header.addEventListener('click', () => this.sortTable(index));
            header.style.cursor = 'pointer';
            header.setAttribute('aria-sort', 'none');
        });

        // Responsive table data attributes for mobile
        this.setupResponsiveTable();

        // Registration button hover effects
        const registerButtons = document.querySelectorAll('.btn-register');
        registerButtons.forEach(button => {
            button.addEventListener('mouseenter', () => {
                button.style.transform = 'scale(1.05)';
            });
            button.addEventListener('mouseleave', () => {
                button.style.transform = 'scale(1)';
            });
        });
    }

    sortTable(columnIndex) {
        const columns = ['name', 'date', 'location', 'cost', 'type', 'duration'];
        const column = columns[columnIndex];

        if (this.currentSort.column === column) {
            this.currentSort.direction = this.currentSort.direction === 'asc' ? 'desc' : 'asc';
        } else {
            this.currentSort.column = column;
            this.currentSort.direction = 'asc';
        }

        this.filteredEvents.sort((a, b) => {
            let aValue = a[column];
            let bValue = b[column];

            // Special handling for dates
            if (column === 'date') {
                aValue = new Date(aValue);
                bValue = new Date(bValue);
            }

            // Special handling for cost
            if (column === 'cost') {
                aValue = parseFloat(aValue);
                bValue = parseFloat(bValue);
            }

            if (aValue < bValue) return this.currentSort.direction === 'asc' ? -1 : 1;
            if (aValue > bValue) return this.currentSort.direction === 'asc' ? 1 : -1;
            return 0;
        });

        this.renderEventsTable();
        this.updateSortIndicators();
    }

    updateSortIndicators() {
        const tableHeaders = document.querySelectorAll('.events-table th');
        tableHeaders.forEach(header => {
            header.setAttribute('aria-sort', 'none');
            header.textContent = header.textContent.replace(' ↑', '').replace(' ↓', '');
        });

        const columns = ['name', 'date', 'location', 'cost', 'type', 'duration'];
        const currentIndex = columns.indexOf(this.currentSort.column);
        if (currentIndex !== -1) {
            const currentHeader = tableHeaders[currentIndex];
            currentHeader.setAttribute('aria-sort', this.currentSort.direction === 'asc' ? 'ascending' : 'descending');
            currentHeader.textContent += this.currentSort.direction === 'asc' ? ' ↑' : ' ↓';
        }
    }

    renderEventsTable() {
        const tbody = document.querySelector('.events-table tbody');
        if (!tbody) return;

        tbody.innerHTML = '';

        this.filteredEvents.forEach(event => {
            const row = document.createElement('tr');

            row.innerHTML = `
                <td data-label="Event Name">${event.name}</td>
                <td data-label="Date"><time datetime="${event.date}">${this.formatDate(event.date)}</time></td>
                <td data-label="Location">${event.location}</td>
                <td data-label="Cost">$${event.cost}</td>
                <td data-label="Type">${event.type}</td>
                <td data-label="Duration">${event.duration}</td>
                <td data-label="Action"><a href="registration.html" class="btn-register">Register</a></td>
            `;

            tbody.appendChild(row);
        });
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }

    updateTableCaption() {
        const caption = document.querySelector('.events-table caption');
        if (caption) {
            caption.textContent = `Complete list of upcoming educational events for 2026 (${this.filteredEvents.length} events)`;
        }
    }

    setupResponsiveTable() {
        // Add data-label attributes for mobile responsiveness
        const rows = document.querySelectorAll('.events-table tbody tr');
        const headers = document.querySelectorAll('.events-table th');

        rows.forEach(row => {
            const cells = row.querySelectorAll('td');
            cells.forEach((cell, index) => {
                if (headers[index]) {
                    cell.setAttribute('data-label', headers[index].textContent.replace(' ↑', '').replace(' ↓', ''));
                }
            });
        });
    }
}

// ========== TABLE RESPONSIVENESS HELPER ==========
function makeTableResponsive() {
    const table = document.querySelector('.events-table');
    if (!table) return;

    // Add wrapper for horizontal scroll on mobile
    const wrapper = document.createElement('div');
    wrapper.className = 'table-responsive';
    wrapper.style.overflowX = 'auto';
    table.parentNode.insertBefore(wrapper, table);
    wrapper.appendChild(table);
}

// ========== INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', () => {
    // Initialize EventsPageManager for events page
    if (document.querySelector('.events-table')) {
        new EventsPageManager();
        makeTableResponsive();
    }

    // Add any additional events page functionality here
    console.log('EduConnect Events Page JavaScript loaded successfully');
});