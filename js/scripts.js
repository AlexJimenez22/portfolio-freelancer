const formulario = document.querySelector('.formulario');
const nombre = document.querySelector('#nombre');
const telefono = document.querySelector('#telefono');
const email = document.querySelector('#email');
const mensaje = document.querySelector('#mensaje');

const datos = {
    nombre: '',
    telefono: '',
    email: '',
    mensaje: ''
}

nombre.addEventListener('input', leerTexto);
telefono.addEventListener('input', leerTexto);
email.addEventListener('input', leerTexto);
mensaje.addEventListener('input', leerTexto);

formulario.addEventListener('submit', (e) => {
    e.preventDefault();

    const {nombre, telefono, email, mensaje} = datos;

    if(nombre === '' || telefono === '' || email ==='' || mensaje === ''){
        mostrarAlerta('Debe de llenar todos los campos', true);
        return; //Detiene la ejecucion
    }


    mostrarAlerta('Mensaje enviado correctamentre');
    formulario.reset(); // Limpia los datos de un formulario

})

function mostrarAlerta(mensaje, error = null){
    alerta = document.createElement("P");
    alerta.textContent = mensaje;
    if(error){
        alerta.classList = 'error';
    } else {
        alerta.classList = 'correcto';
    }
    formulario.appendChild(alerta);

    setTimeout(() => {
        alerta.remove();
    }, 5000);

}

function leerTexto(e){
    datos[e.target.id] = e.target.value;
    console.log(datos);
}