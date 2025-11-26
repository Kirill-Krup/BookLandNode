document.addEventListener('DOMContentLoaded', function() {
  const form = document.getElementById('registrationForm');
  const passwordInput = document.getElementById('password');
  const confirmPasswordInput = document.getElementById('confirmPassword');
  const passwordToggle = document.getElementById('passwordToggle');
  const confirmPasswordToggle = document.getElementById('confirmPasswordToggle');
  const registrationBtn = document.getElementById('registrationBtn');
  const btnText = registrationBtn.querySelector('.btn-text');
  const btnLoader = registrationBtn.querySelector('.btn-loader');

  // ===== Toast Notification =====
  function showToast(message, type = 'error') {
    const toastContainer = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;

    const icon = type === 'error' ? 'fa-exclamation-circle' :
        type === 'success' ? 'fa-check-circle' : 'fa-info-circle';

    toast.innerHTML = `
      <div class="toast-icon">
        <i class="fas ${icon}"></i>
      </div>
      <div class="toast-content">
        <p class="toast-message">${message}</p>
      </div>
      <button class="toast-close">
        <i class="fas fa-times"></i>
      </button>
    `;

    toastContainer.appendChild(toast);

    setTimeout(() => toast.classList.add('show'), 10);

    const closeBtn = toast.querySelector('.toast-close');
    closeBtn.addEventListener('click', () => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    });

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, 5000);
  }

  // ===== Password Toggles =====
  passwordToggle.addEventListener('click', function() {
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);
    const icon = this.querySelector('i');
    icon.classList.toggle('fa-eye');
    icon.classList.toggle('fa-eye-slash');
  });

  confirmPasswordToggle.addEventListener('click', function() {
    const type = confirmPasswordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    confirmPasswordInput.setAttribute('type', type);
    const icon = this.querySelector('i');
    icon.classList.toggle('fa-eye');
    icon.classList.toggle('fa-eye-slash');
  });

  // ===== Password Strength Checker =====
  passwordInput.addEventListener('input', function() {
    const password = this.value;
    const strengthFill = document.getElementById('strengthFill');
    const strengthText = document.getElementById('strengthText');

    let strength = 0;
    let strengthLabel = '';

    if (password.length >= 8) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;

    switch (strength) {
      case 0:
      case 1:
        strengthLabel = 'Слабый';
        strengthFill.style.width = '20%';
        strengthFill.style.background = '#ef4444';
        break;
      case 2:
        strengthLabel = 'Средний';
        strengthFill.style.width = '40%';
        strengthFill.style.background = '#f59e0b';
        break;
      case 3:
        strengthLabel = 'Хороший';
        strengthFill.style.width = '60%';
        strengthFill.style.background = '#3b82f6';
        break;
      case 4:
        strengthLabel = 'Сильный';
        strengthFill.style.width = '80%';
        strengthFill.style.background = '#10b981';
        break;
      case 5:
        strengthLabel = 'Очень сильный';
        strengthFill.style.width = '100%';
        strengthFill.style.background = '#059669';
        break;
    }

    strengthText.textContent = password ? strengthLabel : 'Введите пароль';
  });

  // ===== Validation =====
  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }

  function validatePhone(phone) {
    const re = /^[\+]?[0-9\s\-\(\)]{10,}$/;
    return re.test(phone);
  }

  function showError(input, message) {
    const errorElement = document.getElementById(input.id + 'Error');
    errorElement.textContent = message;
    input.classList.add('error');
  }

  function clearError(input) {
    const errorElement = document.getElementById(input.id + 'Error');
    errorElement.textContent = '';
    input.classList.remove('error');
  }

  function validateField(input) {
    const value = input.value.trim();

    switch (input.id) {
      case 'firstName':
      case 'lastName':
        if (!value) {
          showError(input, 'Поле обязательно для заполнения');
          return false;
        } else if (value.length < 2) {
          showError(input, 'Минимум 2 символа');
          return false;
        } else {
          clearError(input);
          return true;
        }

      case 'login':
        if (!value) {
          showError(input, 'Логин обязателен');
          return false;
        } else if (value.length < 3) {
          showError(input, 'Логин должен содержать минимум 3 символа');
          return false;
        } else {
          clearError(input);
          return true;
        }

      case 'email':
        if (!value) {
          showError(input, 'Email обязателен');
          return false;
        } else if (!validateEmail(value)) {
          showError(input, 'Введите корректный email');
          return false;
        } else {
          clearError(input);
          return true;
        }

      case 'phone':
        if (!value) {
          showError(input, 'Телефон обязателен');
          return false;
        } else if (!validatePhone(value)) {
          showError(input, 'Введите корректный номер телефона');
          return false;
        } else {
          clearError(input);
          return true;
        }

      case 'password':
        if (!value) {
          showError(input, 'Пароль обязателен');
          return false;
        } else if (value.length < 8) {
          showError(input, 'Пароль должен содержать минимум 8 символов');
          return false;
        } else {
          clearError(input);
          return true;
        }

      case 'confirmPassword':
        if (!value) {
          showError(input, 'Подтвердите пароль');
          return false;
        } else if (value !== passwordInput.value) {
          showError(input, 'Пароли не совпадают');
          return false;
        } else {
          clearError(input);
          return true;
        }
    }
  }

  // Real-time validation
  const inputs = ['firstName', 'lastName', 'login', 'email', 'phone', 'password', 'confirmPassword'];

  inputs.forEach(inputId => {
    const input = document.getElementById(inputId);
    input.addEventListener('blur', function() {
      validateField(this);
    });
  });

  confirmPasswordInput.addEventListener('input', function() {
    if (this.value && passwordInput.value) {
      if (this.value !== passwordInput.value) {
        showError(this, 'Пароли не совпадают');
      } else {
        clearError(this);
      }
    }
  });

  // ===== Form Submit =====
  form.addEventListener('submit', async function(e) {
    e.preventDefault();

    let isValid = true;

    inputs.forEach(inputId => {
      const input = document.getElementById(inputId);
      if (!validateField(input)) {
        isValid = false;
      }
    });

    const agreeTerms = document.getElementById('agreeTerms');
    if (!agreeTerms.checked) {
      showToast('Необходимо согласиться с условиями использования', 'error');
      isValid = false;
    }

    if (!isValid) return;

    btnText.style.display = 'none';
    btnLoader.style.display = 'flex';
    registrationBtn.disabled = true;

    const registrationDto = {
      login: document.getElementById('login').value.trim(),
      email: document.getElementById('email').value.trim(),
      password: passwordInput.value,
      phone: document.getElementById('phone').value.trim(),
      firstName: document.getElementById('firstName').value.trim(),
      lastName: document.getElementById('lastName').value.trim(),
      deliveryAddress: document.getElementById('address').value.trim() || null
    };

    try {
      const response = await fetch('/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify(registrationDto)
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);

        let errorMessage = 'Ошибка регистрации';

        if (errorData && errorData.message) {
          const errorType = errorData.message;

          if (errorType.includes('EmailAlreadyExists') || errorType.includes('email')) {
            errorMessage = 'Этот email уже зарегистрирован';
          } else if (errorType.includes('UsernameAlreadyExists') || errorType.includes('login')) {
            errorMessage = 'Этот логин уже занят';
          } else {
            errorMessage = errorData.message;
          }
        }

        showToast(errorMessage, 'error');
        return;
      }

      showToast('Регистрация успешна! Перенаправление...', 'success');

      setTimeout(() => {
        window.location.href = '/HTML/home.html';
      }, 1500);

    } catch (err) {
      console.error('Ошибка при регистрации:', err);
      showToast('Произошла ошибка. Проверьте подключение к интернету.', 'error');
    } finally {
      btnText.style.display = 'inline';
      btnLoader.style.display = 'none';
      registrationBtn.disabled = false;
    }
  });
});
