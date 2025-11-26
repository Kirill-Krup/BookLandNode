document.addEventListener('DOMContentLoaded', function() {
  const form = document.getElementById('loginForm');
  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('password');
  const passwordToggle = document.getElementById('passwordToggle');
  const loginBtn = document.getElementById('loginBtn');
  const btnText = loginBtn.querySelector('.btn-text');
  const btnLoader = loginBtn.querySelector('.btn-loader');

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

    // Анимация появления
    setTimeout(() => toast.classList.add('show'), 10);

    // Кнопка закрытия
    const closeBtn = toast.querySelector('.toast-close');
    closeBtn.addEventListener('click', () => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    });

    // Автоматическое скрытие через 5 секунд
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, 5000);
  }

  // ===== Password Toggle =====
  passwordToggle.addEventListener('click', function() {
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);
    const icon = this.querySelector('i');
    icon.classList.toggle('fa-eye');
    icon.classList.toggle('fa-eye-slash');
  });

  // ===== Validation =====
  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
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

  emailInput.addEventListener('blur', function() {
    if (!this.value) {
      showError(this, 'Email обязателен');
    } else if (!validateEmail(this.value)) {
      showError(this, 'Введите корректный email');
    } else {
      clearError(this);
    }
  });

  passwordInput.addEventListener('blur', function() {
    if (!this.value) {
      showError(this, 'Пароль обязателен');
    } else if (this.value.length < 6) {
      showError(this, 'Пароль должен содержать минимум 6 символов');
    } else {
      clearError(this);
    }
  });

  // ===== Form Submit =====
  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    clearError(emailInput);
    clearError(passwordInput);

    if (!emailInput.value || !validateEmail(emailInput.value)) {
      showError(emailInput, "Введите корректный email");
      return;
    }

    if (!passwordInput.value) {
      showError(passwordInput, "Введите корректный пароль");
      return;
    }

    // Показать загрузку
    loginBtn.disabled = true;
    btnText.style.display = 'none';
    btnLoader.style.display = 'block';

    const loginDto = {
      str: emailInput.value,
      password: passwordInput.value
    };

    try {
      const response = await fetch("/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(loginDto),
        credentials: "include"
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);

        let errorMessage = "Ошибка авторизации";

        if (errorData && errorData.message) {
          const errorType = errorData.message;

          if (errorType.includes("InvalidCredentials") || errorType.includes("пароль")) {
            errorMessage = "Неверный email или пароль";
          } else if (errorType.includes("UserNotFound") || errorType.includes("не найден")) {
            errorMessage = "Пользователь не найден";
          } else if (errorType.includes("EmailAlreadyExists")) {
            errorMessage = "Email уже зарегистрирован";
          } else {
            errorMessage = errorData.message;
          }
        } else if (response.status === 401) {
          errorMessage = "Неверный email или пароль";
        } else if (response.status === 404) {
          errorMessage = "Пользователь не найден";
        }

        showToast(errorMessage, 'error');
        return;
      }

      const user = await response.json();
      console.log("Вошёл как:", user);

      showToast("Успешный вход! Перенаправление...", 'success');

      setTimeout(() => {
        if (user.isBlocked) {
          window.location.href = "/HTML/YouAreBlocked.html";
        } else {
          window.location.href = "/HTML/home.html";
        }
      }, 1000);

    } catch (e) {
      console.error("Ошибка при входе:", e);
      showToast("Произошла ошибка. Проверьте подключение к интернету.", 'error');
    } finally {
      // Убрать загрузку
      loginBtn.disabled = false;
      btnText.style.display = 'inline';
      btnLoader.style.display = 'none';
    }
  });
});
