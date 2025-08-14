// Validación de formulario de registro
document.getElementById('registerForm')?.addEventListener('submit', function(e) {
  e.preventDefault();

  const password = document.getElementById('password').value;
  const confirm = document.getElementById('confirmPassword').value;
  const terms = document.getElementById('terms').checked;

  if (password !== confirm) {
    alert("Las contraseñas no coinciden.");
    return;
  }

  if (!terms) {
    alert("Debe aceptar los términos y condiciones.");
    return;
  }

  alert("Registro exitoso 🎉");
  this.reset(); // Limpia el formulario
});

// Validación de formulario de login
document.getElementById('loginForm')?.addEventListener('submit', function(e) {
  e.preventDefault();

  const user = document.getElementById('loginUser').value;
  const pass = document.getElementById('loginPassword').value;

  if (user === "" || pass === "") {
    alert("Por favor, completa todos los campos.");
    return;
  }

  alert("Inicio de sesión exitoso 🔐");
  this.reset();
});
