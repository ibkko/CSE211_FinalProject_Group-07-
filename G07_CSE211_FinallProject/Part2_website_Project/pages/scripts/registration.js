// CSE211_FinalProject_group[07]_RegistrationPageScript
/**
STUDENT ASSIGNMENT: Marawan Mohamed 
Task: Create FormValidator class (ES6), implement client-side form validation
Deliverables: Email format validation, required fields validation, error message display, form submission testing
Date: January 2, 2026
*/

/**
 * Registration Page JavaScript - EduConnect Event Registration
 * Handles form validation, dynamic pricing, and registration submission
 * Date: January 2, 2026
 */

// ========== FORM VALIDATOR CLASS ==========
class FormValidator {
    constructor(formId) {
        this.form = document.getElementById(formId);
        this.errors = new Map();
        this.eventPrices = {
            'web-dev-bootcamp': 150,
            'data-science-workshop': 175,
            'cloud-computing': 180,
            'ux-ui-design': 250,
            'python-intensive': 200,
            'devops-workshop': 275,
            'ai-ml-seminar': 200,
            'mobile-app-dev': 225,
            'digital-marketing': 125,
            'agile-management': 150,
            'cybersecurity-conf': 300,
            'blockchain-conf': 350
        };
        this.addonPrices = {
            materials: 25,
            certificate: 50,
            lunch: 15,
            accommodation: 100
        };
        this.init();
    }

    init() {
        if (!this.form) return;

        this.setupEventListeners();
        this.setupCustomEventListeners();
        this.updateTotalPrice();
    }

    setupCustomEventListeners() {
        // Listen for authentication success to auto-fill form
        document.addEventListener('authSuccess', (e) => {
            console.log('FormValidator: Authentication successful', e.detail);
            // In a real app, we'd fetch user data here
            const fullNameInput = document.getElementById('fullName');
            if (fullNameInput && !fullNameInput.value) {
                fullNameInput.value = 'Authenticated User';
                this.validateField(fullNameInput);
            }
        });
    }

    setupEventListeners() {
        // Real-time validation
        const inputs = this.form.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
            input.addEventListener('input', () => this.clearFieldError(input));
        });

        // Event selection change
        const eventSelect = document.getElementById('eventSelect');
        if (eventSelect) {
            eventSelect.addEventListener('change', () => this.updateTotalPrice());
        }

        // Ticket type change
        const ticketRadios = document.querySelectorAll('input[name="ticketType"]');
        ticketRadios.forEach(radio => {
            radio.addEventListener('change', () => this.updateTotalPrice());
        });

        // Attendees change
        const attendeesInput = document.getElementById('attendees');
        if (attendeesInput) {
            attendeesInput.addEventListener('input', () => this.updateTotalPrice());
        }

        // Add-ons change
        const addonCheckboxes = document.querySelectorAll('input[name="addons"]');
        addonCheckboxes.forEach(checkbox => {
            checkbox.addEventListener('change', () => this.updateTotalPrice());
        });

        // Form submission
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
    }

    validateField(field) {
        const value = field.value.trim();
        const fieldName = field.name;
        let isValid = true;
        let errorMessage = '';

        // Clear previous error
        this.clearFieldError(field);

        // Required field validation
        if (field.hasAttribute('required') && !value) {
            isValid = false;
            errorMessage = `${this.getFieldLabel(field)} is required.`;
        }

        // Email validation
        if (field.type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid email address.';
            }
        }

        // Phone validation
        if (field.type === 'tel' && value) {
            const phoneRegex = /^\d{3}-\d{3}-\d{4}$/;
            if (!phoneRegex.test(value)) {
                isValid = false;
                errorMessage = 'Phone number must be in format: 555-123-4567';
            }
        }

        // Student ID validation
        if (field.id === 'studentId' && value) {
            const studentIdRegex = /^\d{9}$/;
            if (!studentIdRegex.test(value)) {
                isValid = false;
                errorMessage = 'Student ID must be exactly 9 digits.';
            }
        }

        // Age validation
        if (field.id === 'age' && value) {
            const age = parseInt(value);
            if (age < 16 || age > 100) {
                isValid = false;
                errorMessage = 'Age must be between 16 and 100.';
            }
        }

        // Name validation
        if ((field.id === 'fullName' || field.id === 'emergencyName') && value) {
            if (value.length < 3 || value.length > 50) {
                isValid = false;
                errorMessage = 'Name must be between 3 and 50 characters.';
            }
        }

        // Minlength validation
        if (field.hasAttribute('minlength') && value) {
            const minLength = parseInt(field.getAttribute('minlength'));
            if (value.length < minLength) {
                isValid = false;
                errorMessage = `${this.getFieldLabel(field)} must be at least ${minLength} characters.`;
            }
        }

        // Maxlength validation
        if (field.hasAttribute('maxlength') && value) {
            const maxLength = parseInt(field.getAttribute('maxlength'));
            if (value.length > maxLength) {
                isValid = false;
                errorMessage = `${this.getFieldLabel(field)} must not exceed ${maxLength} characters.`;
            }
        }

        // Min/Max validation for numbers
        if (field.type === 'number' && value) {
            const min = field.hasAttribute('min') ? parseInt(field.getAttribute('min')) : null;
            const max = field.hasAttribute('max') ? parseInt(field.getAttribute('max')) : null;

            if (min !== null && parseInt(value) < min) {
                isValid = false;
                errorMessage = `${this.getFieldLabel(field)} must be at least ${min}.`;
            }

            if (max !== null && parseInt(value) > max) {
                isValid = false;
                errorMessage = `${this.getFieldLabel(field)} must not exceed ${max}.`;
            }
        }

        // Pattern validation
        if (field.hasAttribute('pattern') && value) {
            const pattern = new RegExp(field.getAttribute('pattern'));
            if (!pattern.test(value)) {
                isValid = false;
                errorMessage = field.getAttribute('title') || 'Invalid format.';
            }
        }

        // Show error if invalid
        if (!isValid) {
            this.showFieldError(field, errorMessage);
            this.errors.set(fieldName, errorMessage);
        } else {
            this.errors.delete(fieldName);
        }

        return isValid;
    }

    getFieldLabel(field) {
        const label = this.form.querySelector(`label[for="${field.id}"]`);
        return label ? label.textContent.replace('*', '').trim() : field.name;
    }

    showFieldError(field, message) {
        field.classList.add('error');

        // Find or create error message element
        let errorElement = document.getElementById(`${field.id}Error`);
        if (!errorElement) {
            errorElement = document.createElement('span');
            errorElement.id = `${field.id}Error`;
            errorElement.className = 'error-message';
            field.parentNode.appendChild(errorElement);
        }
        errorElement.textContent = message;
    }

    clearFieldError(field) {
        field.classList.remove('error');
        const errorElement = document.getElementById(`${field.id}Error`);
        if (errorElement) {
            errorElement.textContent = '';
        }
        this.errors.delete(field.name);
    }

    updateTotalPrice() {
        const eventSelect = document.getElementById('eventSelect');
        const ticketType = document.querySelector('input[name="ticketType"]:checked');
        const attendeesInput = document.getElementById('attendees');

        if (!eventSelect || !ticketType || !attendeesInput) return;

        const basePrice = this.eventPrices[eventSelect.value] || 0;
        const attendees = parseInt(attendeesInput.value) || 1;

        let totalPrice = basePrice * attendees;

        // Apply ticket type discount
        if (ticketType.value === 'early-bird') {
            totalPrice *= 0.8; // 20% discount
        } else if (ticketType.value === 'group') {
            totalPrice *= 0.85; // 15% discount
        }

        // Add addon costs
        const addonCheckboxes = document.querySelectorAll('input[name="addons"]:checked');
        addonCheckboxes.forEach(checkbox => {
            const addonPrice = this.addonPrices[checkbox.value] || 0;
            if (checkbox.value === 'lunch') {
                // Assume 3 days for workshops/conferences
                totalPrice += addonPrice * 3 * attendees;
            } else {
                totalPrice += addonPrice * attendees;
            }
        });

        // Update display (you could add a total price display element)
        console.log(`Total Price: $${totalPrice.toFixed(2)}`);
    }

    handleSubmit(e) {
        e.preventDefault();

        // Validate all fields
        const inputs = this.form.querySelectorAll('input, select, textarea');
        let isFormValid = true;

        inputs.forEach(input => {
            if (!this.validateField(input)) {
                isFormValid = false;
            }
        });

        // Check required checkboxes
        const requiredCheckboxes = this.form.querySelectorAll('input[type="checkbox"][required]');
        requiredCheckboxes.forEach(checkbox => {
            if (!checkbox.checked) {
                isFormValid = false;
                this.showFieldError(checkbox, 'This field is required.');
            }
        });

        if (isFormValid) {
            // Form is valid, proceed with submission
            alert('Registration submitted successfully! You will receive a confirmation email shortly.');
            // In a real app, you would submit the form data to a server
            // this.form.submit();
        } else {
            // Scroll to first error
            const firstError = this.form.querySelector('.error');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                firstError.focus();
            }
        }
    }
}

// ========== UTILITY FUNCTIONS ==========
function formatPhoneNumber(input) {
    // Auto-format phone number as user types
    let value = input.value.replace(/\D/g, '');
    if (value.length >= 6) {
        value = value.slice(0, 3) + '-' + value.slice(3, 6) + '-' + value.slice(6, 10);
    } else if (value.length >= 3) {
        value = value.slice(0, 3) + '-' + value.slice(3);
    }
    input.value = value;
}

// ========== INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', () => {
    // Initialize FormValidator for registration form
    if (document.getElementById('registrationForm')) {
        new FormValidator('registrationForm');
    }

    // Auto-format phone numbers
    const phoneInputs = document.querySelectorAll('input[type="tel"]');
    phoneInputs.forEach(input => {
        input.addEventListener('input', () => formatPhoneNumber(input));
    });

    console.log('EduConnect Registration JavaScript loaded successfully');
});