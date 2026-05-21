document.addEventListener('DOMContentLoaded', () => {
    // Manejo del formulario de reservas
    const form = document.getElementById('booking-form');

    if(form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const date = document.getElementById('date').value;
            const time = document.getElementById('time').value;

            // Simulamos el envío la notificación visual
            alert(`¡Gracias ${name}!\n\nTu solicitud de cita para el ${date} a las ${time} ha sido recibida.\nPaulina se pondrá en contacto contigo a la brevedad para confirmar tu reserva e indicarte los siguientes pasos.`);
            
            // Limpia el formulario
            form.reset();
        });
    }

    // Scroll suave para los enlaces de navegación
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
