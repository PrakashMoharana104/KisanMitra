/* ═══════════════════════════════════════════════════════════
   KisanMitra - Contact Form JavaScript
   Form validation and submission handling
   ═══════════════════════════════════════════════════════════ */

// ─── FORM HANDLING ───
function initContactForm() {
  const form = document.getElementById('contact-form');
  
  if (!form) return;

  form.addEventListener('submit', handleFormSubmit);
}

// ─── FORM SUBMIT HANDLER ───
async function handleFormSubmit(e) {
  e.preventDefault();
  
  const form = e.target;
  const submitBtn = document.getElementById('submit-btn');
  const statusDiv = document.getElementById('form-status');
  
  // Get form data
  const formData = {
    name: document.getElementById('name').value.trim(),
    email: document.getElementById('email').value.trim(),
    userType: document.getElementById('userType').value,
    message: document.getElementById('message').value.trim()
  };

  // Validate form
  const validation = validateForm(formData);
  if (!validation.valid) {
    showStatus(statusDiv, 'error', validation.message);
    return;
  }

  // Show loading state
  setButtonLoading(submitBtn, true);
  hideStatus(statusDiv);

  try {
    // Simulate API call (replace with actual API endpoint)
    await simulateApiCall(formData);
    
    // Show success message
    showStatus(statusDiv, 'success', '✅ Thank you for reaching out! We\'ll get back to you within 24 hours.');
    
    // Reset form
    form.reset();
    
  } catch (error) {
    // Show error message
    showStatus(statusDiv, 'error', '❌ Something went wrong. Please try again later.');
    console.error('Form submission error:', error);
  } finally {
    setButtonLoading(submitBtn, false);
  }
}

// ─── FORM VALIDATION ───
function validateForm(data) {
  // Check required fields
  if (!data.name) {
    return { valid: false, message: 'Please enter your name.' };
  }
  
  if (!data.email) {
    return { valid: false, message: 'Please enter your email address.' };
  }
  
  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(data.email)) {
    return { valid: false, message: 'Please enter a valid email address.' };
  }
  
  if (!data.message) {
    return { valid: false, message: 'Please enter your message.' };
  }
  
  if (data.message.length < 10) {
    return { valid: false, message: 'Please enter a message with at least 10 characters.' };
  }
  
  return { valid: true };
}

// ─── STATUS DISPLAY ───
function showStatus(element, type, message) {
  if (!element) return;
  
  element.classList.remove('hidden', 'bg-kisan-50', 'text-kisan-700', 'bg-red-50', 'text-red-700');
  
  if (type === 'success') {
    element.classList.add('bg-kisan-50', 'text-kisan-700');
  } else if (type === 'error') {
    element.classList.add('bg-red-50', 'text-red-700');
  }
  
  element.textContent = message;
}

function hideStatus(element) {
  if (!element) return;
  element.classList.add('hidden');
}

// ─── BUTTON LOADING STATE ───
function setButtonLoading(button, isLoading) {
  if (!button) return;
  
  if (isLoading) {
    button.disabled = true;
    button.innerHTML = `
      <span class="flex items-center justify-center gap-2">
        <span class="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
        Sending...
      </span>
    `;
  } else {
    button.disabled = false;
    button.innerHTML = 'Send Message →';
  }
}

// ─── SIMULATE API CALL ───
function simulateApiCall(data) {
  return new Promise((resolve, reject) => {
    // Simulate network delay
    setTimeout(() => {
      // Simulate 95% success rate
      if (Math.random() > 0.05) {
        console.log('Form data submitted:', data);
        resolve({ success: true });
      } else {
        reject(new Error('Network error'));
      }
    }, 1500);
  });
}

// ─── REAL API CALL (for when backend is ready) ───
async function submitToApi(data) {
  const response = await fetch('/api/contact', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
  });
  
  if (!response.ok) {
    throw new Error('Failed to submit form');
  }
  
  return response.json();
}

// ─── INPUT VALIDATION ON BLUR ───
function initInputValidation() {
  const inputs = document.querySelectorAll('#contact-form input, #contact-form textarea');
  
  inputs.forEach(input => {
    input.addEventListener('blur', function() {
      validateInput(this);
    });
    
    input.addEventListener('input', function() {
      // Clear error state on input
      this.classList.remove('border-red-500', 'focus:border-red-500');
      this.classList.add('border-gray-200', 'focus:border-kisan-400');
    });
  });
}

function validateInput(input) {
  const value = input.value.trim();
  let isValid = true;
  
  if (input.required && !value) {
    isValid = false;
  }
  
  if (input.type === 'email' && value) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    isValid = emailRegex.test(value);
  }
  
  if (isValid) {
    input.classList.remove('border-red-500', 'focus:border-red-500');
    input.classList.add('border-gray-200', 'focus:border-kisan-400');
  } else {
    input.classList.add('border-red-500', 'focus:border-red-500');
    input.classList.remove('border-gray-200', 'focus:border-kisan-400');
  }
  
  return isValid;
}

// ─── INITIALIZE ───
document.addEventListener('DOMContentLoaded', function() {
  initContactForm();
  initInputValidation();
});
