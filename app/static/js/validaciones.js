document.getElementById('form-registro').addEventListener('submit', function(e) {
    let formValido = true;

    // 1. Validar Nombres y Apellidos
    const inputNombres = document.getElementById('nombres');
    const errorNombres = document.getElementById('error-nombres');
    const valorNombres = inputNombres.value.trim();
    const exprNombres  = /^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]{7,60}$/;

    
    // Validamos que tenga contenido y que al menos contenga 7 letras
    if (!valorNombres) {
    errorNombres.textContent   = "El nombre no puede estar vacío.";
    inputNombres.style.borderColor = "#ff3333";
    formValido = false;
} else if (valorNombres.length < 7) {
    errorNombres.textContent   = "El nombre debe tener al menos 7 caracteres.";
    inputNombres.style.borderColor = "#ff3333";
    formValido = false;
} else if (!exprNombres.test(valorNombres)) {
    errorNombres.textContent   = "Solo se permiten letras y espacios. Sin números ni símbolos.";
    inputNombres.style.borderColor = "#ff3333";
    formValido = false;
} else if (valorNombres.split(' ').filter(p => p.length > 0).length < 2) {
    errorNombres.textContent   = "Ingresa tu nombre y apellido completos.";
    inputNombres.style.borderColor = "#ff3333";
    formValido = false;
} else {
    errorNombres.textContent       = "";
    inputNombres.style.borderColor = "#2a2a4a";
}

    // 2. Validar Correo Electrónico
    const inputCorreo = document.getElementById('correo');
    const errorCorreo = document.getElementById('error-correo');
    const exprCorreo = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/;
    
    if (!inputCorreo.value || !exprCorreo.test(inputCorreo.value.trim())) {
        errorCorreo.textContent = " Ingresa una dirección de correo electrónico válida.";
        inputCorreo.style.borderColor = "#ff3333";
        formValido = false;
    } else {
        errorCorreo.textContent = "";
        inputCorreo.style.borderColor = "#2a2a4a";
    }

    // CRÍTICO: Si el formulario NO es válido, detenemos el envío.
    // Si ES válido (true), el código ignorará este IF y enviará los datos a Flask.
    if (!formValido) {
        e.preventDefault();
    }
});