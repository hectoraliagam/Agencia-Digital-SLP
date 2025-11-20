document.addEventListener('DOMContentLoaded', function() {
  // Navegación suave para los enlaces del menú
  document.querySelectorAll('nav ul li a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      target.scrollIntoView({ behavior: 'smooth' });
      if (window.innerWidth <= 768) {
        document.querySelector('.nav-list').classList.remove('active');
        document.getElementById('mobile-menu').classList.remove('active');
        const icon = document.getElementById('mobile-menu').querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
      }
    });
  });

  // Menú responsive: Toggle del menú al hacer clic en el botón hamburger
  document.getElementById('mobile-menu').addEventListener('click', function() {
    this.classList.toggle('active');
    document.querySelector('.nav-list').classList.toggle('active');
    const icon = this.querySelector('i');
    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-times');
  });

  // Efecto de shrink para el header al hacer scroll
  window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
      header.classList.add('shrink');
    } else {
      header.classList.remove('shrink');
    }
  });

  // Manejo del formulario de contacto con validación y envío AJAX
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', async function(e) {
      e.preventDefault();
      const name = document.getElementById('name');
      const email = document.getElementById('email');
      const message = document.getElementById('message');
      const responseDiv = document.getElementById('response');
      responseDiv.textContent = '';
      responseDiv.style.color = '';
      if (!name.value.trim()) {
        responseDiv.textContent = 'Por favor, ingresa tu nombre.';
        responseDiv.style.color = 'red';
        name.focus();
        return;
      }
      if (!email.value.trim() || !validateEmail(email.value)) {
        responseDiv.textContent = 'Por favor, ingresa un correo electrónico válido.';
        responseDiv.style.color = 'red';
        email.focus();
        return;
      }
      if (!message.value.trim()) {
        responseDiv.textContent = 'Por favor, ingresa tu mensaje.';
        responseDiv.style.color = 'red';
        message.focus();
        return;
      }
      const formData = {
        name: name.value.trim(),
        email: email.value.trim(),
        message: message.value.trim()
      };
      try {
        const res = await fetch('/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
        const data = await res.json();
        if (data.success) {
          responseDiv.textContent = data.message;
          responseDiv.style.color = 'green';
          form.reset();
        } else {
          responseDiv.textContent = 'Ocurrió un error. Intenta nuevamente.';
          responseDiv.style.color = 'red';
        }
      } catch (error) {
        console.error('Error al enviar el formulario:', error);
        responseDiv.textContent = 'Ocurrió un error en el servidor.';
        responseDiv.style.color = 'red';
      }
    });
  }

  // Función para validar el formato del correo electrónico
  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  }
});
