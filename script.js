document.addEventListener('DOMContentLoaded', function() {
    const passwordInput = document.getElementById('passwordInput');
    const togglePassword = document.getElementById('togglePassword');
    const strengthFill = document.getElementById('strengthFill');
    const strengthText = document.getElementById('strengthText');
    const strengthMeter = document.querySelector('.strength-meter');
    
    // Criteria elements
    const lengthCriteria = document.getElementById('lengthCriteria');
    const uppercaseCriteria = document.getElementById('uppercaseCriteria');
    const lowercaseCriteria = document.getElementById('lowercaseCriteria');
    const numberCriteria = document.getElementById('numberCriteria');
    const specialCriteria = document.getElementById('specialCriteria');

    // Password visibility toggle
    togglePassword.addEventListener('click', function() {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        
        const icon = this.querySelector('i');
        if (type === 'password') {
            icon.classList.remove('fa-eye-slash');
            icon.classList.add('fa-eye');
        } else {
            icon.classList.remove('fa-eye');
            icon.classList.add('fa-eye-slash');
        }
    });

    // Password strength assessment
    passwordInput.addEventListener('input', function() {
        const password = this.value;
        assessPasswordStrength(password);
    });

    function assessPasswordStrength(password) {
        if (password.length === 0) {
            resetStrengthMeter();
            resetCriteria();
            return;
        }

        // Check individual criteria
        const criteria = {
            length: password.length >= 8,
            uppercase: /[A-Z]/.test(password),
            lowercase: /[a-z]/.test(password),
            number: /[0-9]/.test(password),
            special: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)
        };

        // Update criteria visual feedback
        updateCriteria(criteria);

        // Calculate strength score
        const score = calculateStrengthScore(password, criteria);
        
        // Update strength meter
        updateStrengthMeter(score);
    }

    function calculateStrengthScore(password, criteria) {
        let score = 0;
        
        // Length scoring
        if (password.length >= 8) score += 20;
        if (password.length >= 12) score += 10;
        if (password.length >= 16) score += 10;
        
        // Criteria scoring
        if (criteria.uppercase) score += 15;
        if (criteria.lowercase) score += 15;
        if (criteria.number) score += 15;
        if (criteria.special) score += 15;
        
        // Bonus points for variety and length
        const uniqueChars = new Set(password).size;
        if (uniqueChars >= password.length * 0.7) score += 10;
        
        // Penalty for common patterns
        if (hasCommonPatterns(password)) score -= 20;
        
        return Math.min(100, Math.max(0, score));
    }

    function hasCommonPatterns(password) {
        const commonPatterns = [
            /123456/,
            /password/i,
            /qwerty/i,
            /abc/i,
            /(.)\1{2,}/, // Repeated characters
            /012345/,
            /987654/
        ];
        
        return commonPatterns.some(pattern => pattern.test(password));
    }

    function updateStrengthMeter(score) {
        // Remove all strength classes
        strengthMeter.classList.remove('strength-very-weak', 'strength-weak', 'strength-fair', 'strength-good', 'strength-strong');
        
        let strengthClass = '';
        let strengthLabel = '';
        
        if (score < 20) {
            strengthClass = 'strength-very-weak';
            strengthLabel = 'Very Weak';
        } else if (score < 40) {
            strengthClass = 'strength-weak';
            strengthLabel = 'Weak';
        } else if (score < 60) {
            strengthClass = 'strength-fair';
            strengthLabel = 'Fair';
        } else if (score < 80) {
            strengthClass = 'strength-good';
            strengthLabel = 'Good';
        } else {
            strengthClass = 'strength-strong';
            strengthLabel = 'Strong';
        }
        
        strengthMeter.classList.add(strengthClass);
        strengthText.textContent = strengthLabel;
    }

    function updateCriteria(criteria) {
        updateCriteriaItem(lengthCriteria, criteria.length);
        updateCriteriaItem(uppercaseCriteria, criteria.uppercase);
        updateCriteriaItem(lowercaseCriteria, criteria.lowercase);
        updateCriteriaItem(numberCriteria, criteria.number);
        updateCriteriaItem(specialCriteria, criteria.special);
    }

    function updateCriteriaItem(element, isValid) {
        const icon = element.querySelector('i');
        
        if (isValid) {
            element.classList.remove('invalid');
            element.classList.add('valid');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-check');
        } else {
            element.classList.remove('valid');
            element.classList.add('invalid');
            icon.classList.remove('fa-check');
            icon.classList.add('fa-times');
        }
    }

    function resetStrengthMeter() {
        strengthMeter.classList.remove('strength-very-weak', 'strength-weak', 'strength-fair', 'strength-good', 'strength-strong');
        strengthText.textContent = 'Enter a password';
    }

    function resetCriteria() {
        const criteriaItems = [lengthCriteria, uppercaseCriteria, lowercaseCriteria, numberCriteria, specialCriteria];
        
        criteriaItems.forEach(item => {
            item.classList.remove('valid', 'invalid');
            const icon = item.querySelector('i');
            icon.classList.remove('fa-check');
            icon.classList.add('fa-times');
        });
    }

    // Generate random password function (bonus feature)
    function generateRandomPassword(length = 12) {
        const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        const lowercase = 'abcdefghijklmnopqrstuvwxyz';
        const numbers = '0123456789';
        const special = '!@#$%^&*()_+-=[]{}|;:,.<>?';
        
        const allChars = uppercase + lowercase + numbers + special;
        let password = '';
        
        // Ensure at least one character from each category
        password += uppercase[Math.floor(Math.random() * uppercase.length)];
        password += lowercase[Math.floor(Math.random() * lowercase.length)];
        password += numbers[Math.floor(Math.random() * numbers.length)];
        password += special[Math.floor(Math.random() * special.length)];
        
        // Fill the rest randomly
        for (let i = 4; i < length; i++) {
            password += allChars[Math.floor(Math.random() * allChars.length)];
        }
        
        // Shuffle the password
        return password.split('').sort(() => Math.random() - 0.5).join('');
    }

    // Add keyboard shortcut for password generation (Ctrl+G)
    document.addEventListener('keydown', function(e) {
        if (e.ctrlKey && e.key === 'g') {
            e.preventDefault();
            const randomPassword = generateRandomPassword(12);
            passwordInput.value = randomPassword;
            assessPasswordStrength(randomPassword);
        }
    });

    // Add copy to clipboard functionality
    passwordInput.addEventListener('dblclick', function() {
        if (this.value) {
            navigator.clipboard.writeText(this.value).then(() => {
                // Show temporary feedback
                const originalPlaceholder = this.placeholder;
                this.placeholder = 'Password copied to clipboard!';
                setTimeout(() => {
                    this.placeholder = originalPlaceholder;
                }, 2000);
            });
        }
    });

    // Initialize with empty state
    resetStrengthMeter();
    resetCriteria();
});
