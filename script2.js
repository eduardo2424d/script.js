const form = document.getElementById("Formulario");

if (form) {
    form.addEventListener("submit", function (pollo) {
        const nombre = document.getElementById('nombre').value.trim();
        const correo = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value.trim();

    if (nombre === '' ||correo === '' || password === '') {
        alert('por favor, complete todos los campos del formulario.');
        pollo.preventDefault();
        return false;
    } else {
        alert('Formulario enviado correctamente.');
        return true;

    }
    if (nombre === '' && correo === '' && password === '') {
        alert('por favor, complete todos los campos del formulario.');
        pollo.preventDefault();
        return false;
    } else {
        alert('Formulario enviado correctamente.');
        return true;
    }

    if (correo !== ''){
        alert('por favor, coloque su correo.');
        pollo.preventDefault();
        return false;
    } else {
        alert('Formulario enviado correctamente.');
        return true;
    }

    if (password !== ''){
        alert('por favor, coloque su contraseña.');
        pollo.preventDefault();
        return false;
    } else {
        alert('Formulario enviado correctamente.');
        return true;
    }



    });

}
