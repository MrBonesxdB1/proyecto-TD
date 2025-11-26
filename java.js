document.addEventListener('DOMContentLoaded', function(){
  const form = document.getElementById('contactForm');
  const msg = document.getElementById('formMessage');

  form.addEventListener('submit', function(e){
    e.preventDefault();
    msg.textContent = '';

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if(!name || !email || !message){
      msg.textContent = 'Por favor completa todos los campos antes de enviar.';
      msg.style.color = 'crimson';
      return;
    }

    if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)){
      msg.textContent = 'Por favor ingresa un correo electrónico válido.';
      msg.style.color = 'crimson';
      return;
    }

    msg.textContent = 'Mensaje enviado correctamente. ¡Gracias por escribirnos!';
    msg.style.color = 'green';

    form.reset();
  });
});
