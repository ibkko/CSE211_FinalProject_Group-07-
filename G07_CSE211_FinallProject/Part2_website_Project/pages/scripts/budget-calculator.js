// CSE211_FinalProject_group[07]_BudgetCalculatorPageScript
/**
STUDENT ASSIGNMENT: Youssef Wael 
Task: Create BudgetCalculator class (ES6), implement calculation logic
Deliverables: Dynamic cost display, event listeners for calculator buttons, calculation accuracy testing
Date: January 2, 2026
*/

/**
 * Budget Calculator Page JavaScript - EduConnect Budget Calculator
 * Handles budget calculations, form interactions, and result display
 * Date: January 2, 2026
 */

// ========== BUDGET CALCULATOR CLASS ==========
class BudgetCalculator {
    constructor() {
        this.init();
    }

    init() {
        this.setupEventListeners();
    }

    setupEventListeners() {
        // Calculate button
        const calculateBtn = document.getElementById('calculateBtn');
        if (calculateBtn) {
            calculateBtn.addEventListener('click', () => this.calculateAndDisplay());
        }

        // Reset button
        const resetBtn = document.getElementById('resetBtn');
        if (resetBtn) {
            resetBtn.addEventListener('click', () => this.resetCalculator());
        }

        // Auto-calculate on input change
        const inputs = document.querySelectorAll('#budgetCalculatorForm input[type="number"]');
        inputs.forEach(input => {
            input.addEventListener('input', () => this.calculateAndDisplay());
        });
    }

    calculateAndDisplay() {
        const costs = this.getFormValues();
        const breakdown = this.calculateBreakdown(costs);
        const total = this.calculateTotal(breakdown);
        const perPerson = costs.numberOfTickets > 0 ? total / costs.numberOfTickets : 0;

        this.displayResults(breakdown, total, perPerson);
    }

    getFormValues() {
        return {
            ticketPrice: parseFloat(document.getElementById('ticketPrice').value) || 0,
            numberOfTickets: parseInt(document.getElementById('numberOfTickets').value) || 1,
            courseMaterials: parseFloat(document.getElementById('courseMaterials').value) || 0,
            certificate: parseFloat(document.getElementById('certificate').value) || 0,
            transportation: parseFloat(document.getElementById('transportation').value) || 0,
            localTransport: parseFloat(document.getElementById('localTransport').value) || 0,
            parkingFees: parseFloat(document.getElementById('parkingFees').value) || 0,
            hotelPerNight: parseFloat(document.getElementById('hotelPerNight').value) || 0,
            numberOfNights: parseInt(document.getElementById('numberOfNights').value) || 0,
            mealsPerDay: parseFloat(document.getElementById('mealsPerDay').value) || 0,
            numberOfDays: parseInt(document.getElementById('numberOfDays').value) || 0,
            cateringLunch: parseFloat(document.getElementById('cateringLunch').value) || 0,
            miscellaneous: parseFloat(document.getElementById('miscellaneous').value) || 0
        };
    }

    calculateBreakdown(costs) {
        return {
            eventRegistration: (costs.ticketPrice * costs.numberOfTickets) + costs.courseMaterials + costs.certificate,
            travel: costs.transportation + costs.localTransport + costs.parkingFees,
            accommodation: costs.hotelPerNight * costs.numberOfNights,
            meals: (costs.mealsPerDay * costs.numberOfDays) + (costs.cateringLunch * costs.numberOfDays),
            additional: costs.miscellaneous
        };
    }

    calculateTotal(breakdown) {
        return breakdown.eventRegistration + breakdown.travel + breakdown.accommodation + breakdown.meals + breakdown.additional;
    }

    displayResults(breakdown, total, perPerson) {
        // Hide the "no results" message and show detailed results
        const resultsDisplay = document.getElementById('resultsDisplay');
        const detailedResults = document.getElementById('detailedResults');

        if (resultsDisplay) {
            resultsDisplay.style.display = 'none';
        }

        if (detailedResults) {
            detailedResults.style.display = 'block';
        }

        // Update individual cost displays
        this.updateElement('eventCostResult', breakdown.eventRegistration);
        this.updateElement('travelCostResult', breakdown.travel);
        this.updateElement('accommodationCostResult', breakdown.accommodation);
        this.updateElement('mealsCostResult', breakdown.meals);
        this.updateElement('additionalCostResult', breakdown.additional);
        this.updateElement('totalCostDisplay', total);
        this.updateElement('perPersonCost', perPerson);
    }

    updateElement(elementId, value) {
        const element = document.getElementById(elementId);
        if (element) {
            element.textContent = `$${value.toFixed(2)}`;
        }
    }

    resetCalculator() {
        // Reset form
        const form = document.getElementById('budgetCalculatorForm');
        if (form) {
            form.reset();
        }

        // Hide detailed results and show initial message
        const resultsDisplay = document.getElementById('resultsDisplay');
        const detailedResults = document.getElementById('detailedResults');

        if (resultsDisplay) {
            resultsDisplay.style.display = 'block';
        }

        if (detailedResults) {
            detailedResults.style.display = 'none';
        }

        // Reset all result displays to $0.00
        const resultElements = [
            'eventCostResult', 'travelCostResult', 'accommodationCostResult',
            'mealsCostResult', 'additionalCostResult', 'totalCostDisplay', 'perPersonCost'
        ];

        resultElements.forEach(id => {
            const element = document.getElementById(id);
            if (element) {
                element.textContent = '$0.00';
            }
        });
    }
}

// ========== INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', () => {
    // Initialize BudgetCalculator for budget calculator page
    if (document.getElementById('budgetCalculatorForm')) {
        new BudgetCalculator();
    }

    console.log('EduConnect Budget Calculator JavaScript loaded successfully');
});