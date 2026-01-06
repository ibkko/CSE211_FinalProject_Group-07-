// CSE211_FinalProject_group[07]_ContactPageScript
/**
STUDENT ASSIGNMENT: Oday Ashraf 
Task: Add interactivity to contact page, form validation, contact information handling
Deliverables: Contact form functionality, interactive contact elements, browser testing
Date: January 2, 2026
*/

/**
 * Contact Page JavaScript - EduConnect Contact Form
 * Handles form validation, submission, and interactive elements
 * Date: January 2, 2026
 */

// ========== CONTACT FORM VALIDATOR CLASS ==========
class ContactFormValidator {
    constructor(formElement) {
        this.form = formElement;
        this.isSubmitting = false;
        this.init();
    }

    init() {
        this.setupFormValidation();
        this.setupRealTimeValidation();
        this.setupFormSubmission();
        this.setupAccessibilityFeatures();
    }

    setupFormValidation() {
        const requiredFields = this.form.querySelectorAll('[required]');
        const emailField = this.form.querySelector('#email');
        const phoneField = this.form.querySelector('#phone');

        // Add validation event listeners
        requiredFields.forEach(field => {
            field.addEventListener('blur', () => this.validateField(field));
            field.addEventListener('input', () => this.clearFieldError(field));
        });

        if (emailField) {
            emailField.addEventListener('blur', () => this.validateEmail(emailField));
        }

        if (phoneField) {
            phoneField.addEventListener('input', (e) => this.formatPhoneNumber(e.target));
            phoneField.addEventListener('blur', () => this.validatePhone(phoneField));
        }
    }

    setupRealTimeValidation() {
        // Real-time character count for message field
        const messageField = this.form.querySelector('#message');
        const charCount = this.form.querySelector('.char-count');

        if (messageField && charCount) {
            const maxLength = messageField.getAttribute('maxlength') || 500;

            messageField.addEventListener('input', () => {
                const currentLength = messageField.value.length;
                charCount.textContent = `${currentLength}/${maxLength}`;

                if (currentLength > maxLength * 0.9) {
                    charCount.classList.add('warning');
                } else {
                    charCount.classList.remove('warning');
                }
            });
        }
    }

    setupFormSubmission() {
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();

            if (this.validateForm()) {
                this.submitForm();
            }
        });
    }

    setupAccessibilityFeatures() {
        // Add ARIA labels and descriptions
        const fields = this.form.querySelectorAll('input, textarea, select');
        fields.forEach(field => {
            const label = this.form.querySelector(`label[for="${field.id}"]`);
            if (label && !field.getAttribute('aria-labelledby')) {
                field.setAttribute('aria-labelledby', label.id || field.id + '-label');
            }
        });

        // Add live region for form status
        this.liveRegion = document.createElement('div');
        this.liveRegion.setAttribute('aria-live', 'polite');
        this.liveRegion.setAttribute('aria-atomic', 'true');
        this.liveRegion.className = 'sr-only';
        this.form.appendChild(this.liveRegion);
    }

    validateForm() {
        let isValid = true;
        const requiredFields = this.form.querySelectorAll('[required]');

        requiredFields.forEach(field => {
            if (!this.validateField(field)) {
                isValid = false;
            }
        });

        // Validate email specifically
        const emailField = this.form.querySelector('#email');
        if (emailField && !this.validateEmail(emailField)) {
            isValid = false;
        }

        // Validate phone if provided
        const phoneField = this.form.querySelector('#phone');
        if (phoneField && phoneField.value.trim() && !this.validatePhone(phoneField)) {
            isValid = false;
        }

        return isValid;
    }

    validateField(field) {
        const value = field.value.trim();
        let isValid = true;
        let errorMessage = '';

        // Check if required field is empty
        if (field.hasAttribute('required') && !value) {
            isValid = false;
            errorMessage = `${this.getFieldLabel(field)} is required.`;
        }

        // Check minimum length
        const minLength = field.getAttribute('minlength');
        if (value && minLength && value.length < parseInt(minLength)) {
            isValid = false;
            errorMessage = `${this.getFieldLabel(field)} must be at least ${minLength} characters long.`;
        }

        // Check maximum length
        const maxLength = field.getAttribute('maxlength');
        if (value && maxLength && value.length > parseInt(maxLength)) {
            isValid = false;
            errorMessage = `${this.getFieldLabel(field)} must be no more than ${maxLength} characters long.`;
        }

        this.showFieldError(field, isValid ? '' : errorMessage);
        return isValid;
    }

    validateEmail(field) {
        const value = field.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (value && !emailRegex.test(value)) {
            this.showFieldError(field, 'Please enter a valid email address.');
            return false;
        }

        return true;
    }

    validatePhone(field) {
        const value = field.value.trim();
        // Allow various phone formats: (123) 456-7890, 123-456-7890, 1234567890
        const phoneRegex = /^[\+]?[\d\s\-\(\)]{10,}$/;

        if (value && !phoneRegex.test(value.replace(/\s/g, ''))) {
            this.showFieldError(field, 'Please enter a valid phone number.');
            return false;
        }

        return true;
    }

    formatPhoneNumber(field) {
        let value = field.value.replace(/\D/g, ''); // Remove non-digits

        if (value.length >= 10) {
            value = value.substring(0, 10); // Limit to 10 digits
            field.value = value.replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2-$3');
        }
    }

    getFieldLabel(field) {
        const label = this.form.querySelector(`label[for="${field.id}"]`);
        return label ? label.textContent.replace('*', '').trim() : field.name || 'This field';
    }

    showFieldError(field, message) {
        this.clearFieldError(field);

        if (message) {
            field.classList.add('error');
            field.setAttribute('aria-invalid', 'true');

            const errorElement = document.createElement('div');
            errorElement.className = 'field-error';
            errorElement.textContent = message;
            errorElement.setAttribute('role', 'alert');

            field.parentNode.insertBefore(errorElement, field.nextSibling);
        } else {
            field.classList.remove('error');
            field.setAttribute('aria-invalid', 'false');
        }
    }

    clearFieldError(field) {
        const errorElement = field.parentNode.querySelector('.field-error');
        if (errorElement) {
            errorElement.remove();
        }
        field.classList.remove('error');
        field.setAttribute('aria-invalid', 'false');
    }

    async submitForm() {
        if (this.isSubmitting) return;

        this.isSubmitting = true;
        const submitButton = this.form.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;

        // Update button state
        submitButton.disabled = true;
        submitButton.textContent = 'Sending...';
        this.liveRegion.textContent = 'Sending your message...';

        try {
            // Simulate form submission (replace with actual API call)
            await this.simulateSubmission();

            // Show success message
            this.showSuccessMessage();
            this.form.reset();

            // Reset character count
            const charCount = this.form.querySelector('.char-count');
            if (charCount) {
                charCount.textContent = '0/500';
                charCount.classList.remove('warning');
            }

            this.liveRegion.textContent = 'Message sent successfully!';

        } catch (error) {
            console.error('Form submission error:', error);
            this.showErrorMessage('Failed to send message. Please try again.');
            this.liveRegion.textContent = 'Failed to send message. Please try again.';
        } finally {
            // Reset button state
            submitButton.disabled = false;
            submitButton.textContent = originalText;
            this.isSubmitting = false;
        }
    }

    simulateSubmission() {
        // Simulate network delay
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Simulate occasional failure for testing
                if (Math.random() > 0.9) {
                    reject(new Error('Network error'));
                } else {
                    resolve();
                }
            }, 2000);
        });
    }

    showSuccessMessage() {
        const successMessage = document.createElement('div');
        successMessage.className = 'form-message success';
        successMessage.innerHTML = `
            <i class="fas fa-check-circle" aria-hidden="true"></i>
            <span>Thank you for your message! We'll get back to you within 24 hours.</span>
        `;

        this.form.insertBefore(successMessage, this.form.firstChild);

        // Auto-remove after 5 seconds
        setTimeout(() => {
            if (successMessage.parentNode) {
                successMessage.remove();
            }
        }, 5000);
    }

    showErrorMessage(message) {
        const errorMessage = document.createElement('div');
        errorMessage.className = 'form-message error';
        errorMessage.innerHTML = `
            <i class="fas fa-exclamation-triangle" aria-hidden="true"></i>
            <span>${message}</span>
        `;

        this.form.insertBefore(errorMessage, this.form.firstChild);

        // Auto-remove after 5 seconds
        setTimeout(() => {
            if (errorMessage.parentNode) {
                errorMessage.remove();
            }
        }, 5000);
    }
}

// ========== CONTACT INFO INTERACTION CLASS ==========
class ContactInfoCard {
    constructor(cardElement) {
        this.card = cardElement;
        this.init();
    }

    init() {
        this.card.addEventListener('click', () => this.handleCardClick());
        this.card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.handleCardClick();
            }
        });

        // Add hover effects
        this.card.addEventListener('mouseenter', () => {
            this.card.style.transform = 'translateY(-5px)';
        });

        this.card.addEventListener('mouseleave', () => {
            this.card.style.transform = 'translateY(0)';
        });
    }

    handleCardClick() {
        const link = this.card.querySelector('a');
        if (link) {
            // For email and phone, copy to clipboard
            if (link.href.startsWith('mailto:') || link.href.startsWith('tel:')) {
                this.copyToClipboard(link.href.replace(/^mailto:/, '').replace(/^tel:/, ''));
            } else {
                // For other links, navigate
                window.open(link.href, '_blank');
            }
        }
    }

    async copyToClipboard(text) {
        try {
            await navigator.clipboard.writeText(text);

            // Show feedback
            this.showCopyFeedback('Copied to clipboard!');

            // Announce to screen readers
            const liveRegion = document.querySelector('.sr-live-region') || this.createLiveRegion();
            liveRegion.textContent = `${text} copied to clipboard`;

        } catch (error) {
            console.error('Failed to copy to clipboard:', error);
            // Fallback for older browsers
            this.fallbackCopyToClipboard(text);
        }
    }

    fallbackCopyToClipboard(text) {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();

        try {
            document.execCommand('copy');
            this.showCopyFeedback('Copied to clipboard!');
        } catch (error) {
            console.error('Fallback copy failed:', error);
            this.showCopyFeedback('Copy failed. Please select and copy manually.');
        }

        document.body.removeChild(textArea);
    }

    showCopyFeedback(message) {
        const feedback = document.createElement('div');
        feedback.className = 'copy-feedback';
        feedback.textContent = message;
        feedback.setAttribute('role', 'status');
        feedback.setAttribute('aria-live', 'polite');

        this.card.appendChild(feedback);

        setTimeout(() => {
            if (feedback.parentNode) {
                feedback.remove();
            }
        }, 2000);
    }

    createLiveRegion() {
        const liveRegion = document.createElement('div');
        liveRegion.className = 'sr-live-region';
        liveRegion.setAttribute('aria-live', 'polite');
        liveRegion.setAttribute('aria-atomic', 'true');
        liveRegion.style.position = 'absolute';
        liveRegion.style.left = '-10000px';
        liveRegion.style.width = '1px';
        liveRegion.style.height = '1px';
        liveRegion.style.overflow = 'hidden';
        document.body.appendChild(liveRegion);
        return liveRegion;
    }
}

// ========== INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', () => {
    // Initialize ContactFormValidator for contact form
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        new ContactFormValidator(contactForm);
    }

    // Initialize contact info cards
    const contactCards = document.querySelectorAll('.contact-card');
    contactCards.forEach(card => new ContactInfoCard(card));

    // Add any additional contact page functionality here
    console.log('EduConnect Contact Page JavaScript loaded successfully');
});