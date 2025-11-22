// Form Validation
class FormValidator {
    constructor() {
        this.form = document.getElementById('contactForm');
        this.submitBtn = document.querySelector('.submit-btn');
        
        this.init();
    }

    init() {
        this.setupValidation();
        this.setupFormSubmission();
    }

    setupValidation() {
        const inputs = this.form.querySelectorAll('.form-input');
        
        inputs.forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
            input.addEventListener('input', () => this.clearError(input));
        });
    }

    validateField(field) {
        const value = field.value.trim();
        const fieldName = field.getAttribute('id');
        
        this.clearError(field);

        switch(fieldName) {
            case 'name':
                if (value.length < 2) {
                    this.showError(field, 'Nome deve ter pelo menos 2 caracteres');
                    return false;
                }
                break;
                
            case 'email':
                if (!this.isValidEmail(value)) {
                    this.showError(field, 'Por favor, insira um e-mail válido');
                    return false;
                }
                break;
                
            case 'subject':
                if (value.length < 5) {
                    this.showError(field, 'Assunto deve ter pelo menos 5 caracteres');
                    return false;
                }
                break;
                
            case 'message':
                if (value.length < 10) {
                    this.showError(field, 'Mensagem deve ter pelo menos 10 caracteres');
                    return false;
                }
                break;
        }
        
        return true;
    }

    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    showError(field, message) {
        field.classList.add('error');
        
        let errorElement = field.parentNode.querySelector('.error-message');
        if (!errorElement) {
            errorElement = document.createElement('div');
            errorElement.className = 'error-message';
            field.parentNode.appendChild(errorElement);
        }
        
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }

    clearError(field) {
        field.classList.remove('error');
        
        const errorElement = field.parentNode.querySelector('.error-message');
        if (errorElement) {
            errorElement.style.display = 'none';
        }
    }

    setupFormSubmission() {
        this.form.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            if (this.validateForm()) {
                await this.submitForm();
            }
        });
    }

    validateForm() {
        const inputs = this.form.querySelectorAll('.form-input');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!this.validateField(input)) {
                isValid = false;
            }
        });
        
        return isValid;
    }

    async submitForm() {
        const formData = new FormData(this.form);
        const data = Object.fromEntries(formData);
        
        // Show loading state
        const originalText = this.submitBtn.innerHTML;
        this.submitBtn.disabled = true;
        this.submitBtn.innerHTML = '<span>Enviando...</span>';
        
        try {
            // Simulate API call
            await this.simulateAPICall(data);
            
            this.showNotification('Mensagem enviada com sucesso! Entrarei em contato em breve.', 'success');
            this.form.reset();
            
        } catch (error) {
            this.showNotification('Erro ao enviar mensagem. Tente novamente.', 'error');
        } finally {
            // Reset button state
            this.submitBtn.disabled = false;
            this.submitBtn.innerHTML = originalText;
        }
    }

    simulateAPICall(data) {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve();
            }, 1500);
        });
    }

    showNotification(message, type) {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${type === 'success' ? 'check' : 'exclamation'}"></i>
                <span>${message}</span>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => notification.classList.add('show'), 100);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 4000);
    }
}

// Initialize Form Validator
document.addEventListener('DOMContentLoaded', () => {
    new FormValidator();
});