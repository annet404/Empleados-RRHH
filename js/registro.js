// ============================================
// PARTE 1: GESTION DE DEPARTAMENTOS
// ============================================

// Array para almacenar los departamentos
let departamentos = [];

// Obtener referencias a los elementos del DOM
const departamentoInput = document.getElementById('departamentoInput');
const agregarBtn = document.getElementById('agregarDepartamentoBtn');
const listaDepartamentos = document.getElementById('listaDepartamentos');

// Cargar departamentos guardados al iniciar
function cargarDepartamentos() {
    const guardados = localStorage.getItem('departamentos');
    if (guardados) {
        departamentos = JSON.parse(guardados);
        actualizarListaDepartamentos();
    }
}

// Guardar departamentos en localStorage
function guardarDepartamentos() {
    localStorage.setItem('departamentos', JSON.stringify(departamentos));
}

function actualizarListaDepartamentos() {
    listaDepartamentos.innerHTML = '';
    
    departamentos.forEach(departamento => {
        const li = document.createElement('li');
        li.textContent = departamento;
        listaDepartamentos.appendChild(li);
    });
}

function agregarDepartamento(nombreDepartamento) {
    if (!nombreDepartamento || nombreDepartamento.trim() === '') {
        alert('Por favor, ingrese un nombre de departamento valido');
        return false;
    }
    
    const nombreNormalizado = nombreDepartamento.trim();
    
    const existe = departamentos.some(depto => 
        depto.toLowerCase() === nombreNormalizado.toLowerCase()
    );
    
    if (existe) {
        alert('El departamento "' + nombreNormalizado + '" ya existe en la lista');
        return false;
    }
    
    departamentos.push(nombreNormalizado);
    actualizarListaDepartamentos();
    guardarDepartamentos();
    departamentoInput.value = '';
    
    return true;
}

agregarBtn.addEventListener('click', () => {
    agregarDepartamento(departamentoInput.value);
});

departamentoInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        agregarDepartamento(departamentoInput.value);
    }
});

// ============================================
// PARTE 2: REGISTRO DE EMPLEADOS
// ============================================

let empleados = [];

// Obtener referencias a los elementos del formulario
const empleadoForm = document.getElementById('empleadoForm');

const numEmpleadoInput = document.getElementById('numEmpleado');
const nombreInput = document.getElementById('nombre');
const apellidoInput = document.getElementById('apellido');
const edadInput = document.getElementById('edad');
const antiguedadInput = document.getElementById('antiguedad');

const errorNumEmpleado = document.getElementById('errorNumEmpleado');
const errorNombre = document.getElementById('errorNombre');
const errorApellido = document.getElementById('errorApellido');
const errorEdad = document.getElementById('errorEdad');
const errorAntiguedad = document.getElementById('errorAntiguedad');

let validacion = {
    numEmpleado: false,
    nombre: false,
    apellido: false,
    edad: false,
    antiguedad: false
};

// Cargar empleados guardados al iniciar
function cargarEmpleados() {
    const guardados = localStorage.getItem('empleados');
    if (guardados) {
        empleados = JSON.parse(guardados);
    }
}

// Guardar empleados en localStorage
function guardarEmpleados() {
    localStorage.setItem('empleados', JSON.stringify(empleados));
}

function validarNumEmpleado() {
    const valor = numEmpleadoInput.value.trim();
    
    if (valor === '') {
        errorNumEmpleado.textContent = 'El campo numero de empleado no puede quedar vacio';
        validacion.numEmpleado = false;
        return false;
    }
    
    errorNumEmpleado.textContent = '';
    validacion.numEmpleado = true;
    return true;
}

function validarNombre() {
    const valor = nombreInput.value.trim();
    
    if (valor === '') {
        errorNombre.textContent = 'El campo nombre no puede quedar vacio';
        validacion.nombre = false;
        return false;
    }
    
    errorNombre.textContent = '';
    validacion.nombre = true;
    return true;
}

function validarApellido() {
    const valor = apellidoInput.value.trim();
    
    if (valor === '') {
        errorApellido.textContent = 'El campo apellido no puede quedar vacio';
        validacion.apellido = false;
        return false;
    }
    
    errorApellido.textContent = '';
    validacion.apellido = true;
    return true;
}

function validarEdad() {
    const valor = edadInput.value;
    
    if (valor === '') {
        errorEdad.textContent = 'El campo edad no puede quedar vacio';
        validacion.edad = false;
        return false;
    }
    
    const edad = Number(valor);
    if (isNaN(edad) || edad < 18 || edad > 65) {
        errorEdad.textContent = 'La edad debe estar entre 18 y 65 años';
        validacion.edad = false;
        return false;
    }
    
    errorEdad.textContent = '';
    validacion.edad = true;
    return true;
}

function validarAntiguedad() {
    const valor = antiguedadInput.value;
    
    if (valor === '') {
        errorAntiguedad.textContent = 'El campo años de antiguedad no puede quedar vacio';
        validacion.antiguedad = false;
        return false;
    }
    
    const antiguedad = Number(valor);
    if (isNaN(antiguedad) || antiguedad < 0 || antiguedad > 40) {
        errorAntiguedad.textContent = 'Los años de antiguedad deben estar entre 0 y 40';
        validacion.antiguedad = false;
        return false;
    }
    
    errorAntiguedad.textContent = '';
    validacion.antiguedad = true;
    return true;
}

function validarTodosLosCampos() {
    return validarNumEmpleado() && 
           validarNombre() && 
           validarApellido() && 
           validarEdad() && 
           validarAntiguedad();
}

function agregarEmpleado(empleadoData) {
    empleados.push(empleadoData);
    guardarEmpleados();
}

numEmpleadoInput.addEventListener('input', validarNumEmpleado);
nombreInput.addEventListener('input', validarNombre);
apellidoInput.addEventListener('input', validarApellido);
edadInput.addEventListener('input', validarEdad);
antiguedadInput.addEventListener('input', validarAntiguedad);

numEmpleadoInput.addEventListener('blur', validarNumEmpleado);
nombreInput.addEventListener('blur', validarNombre);
apellidoInput.addEventListener('blur', validarApellido);
edadInput.addEventListener('blur', validarEdad);
antiguedadInput.addEventListener('blur', validarAntiguedad);

empleadoForm.addEventListener('submit', (event) => {
    event.preventDefault();
    
    if (!validarTodosLosCampos()) {
        alert('Por favor, corrija los errores en el formulario antes de continuar');
        return;
    }
    
    // Verificar que el numero de empleado no exista ya
    const numeroExistente = empleados.some(emp => emp.numero === numEmpleadoInput.value.trim());
    if (numeroExistente) {
        alert('El numero de empleado ya existe. Por favor, use un numero diferente.');
        return;
    }
    
    const nuevoEmpleado = {
        numero: numEmpleadoInput.value.trim(),
        nombre: nombreInput.value.trim(),
        apellido: apellidoInput.value.trim(),
        nombreCompleto: nombreInput.value.trim() + ' ' + apellidoInput.value.trim(),
        edad: Number(edadInput.value),
        antiguedad: Number(antiguedadInput.value)
    };
    
    agregarEmpleado(nuevoEmpleado);
    
    empleadoForm.reset();
    
    validacion = {
        numEmpleado: false,
        nombre: false,
        apellido: false,
        edad: false,
        antiguedad: false
    };
    
    alert('Empleado registrado exitosamente');
});

// Boton para ir a estadisticas
const verEstadisticasBtn = document.getElementById('verEstadisticasBtn');
verEstadisticasBtn.addEventListener('click', () => {
    window.location.href = 'estadisticas.html';
});

// Inicializar
cargarDepartamentos();
cargarEmpleados();
actualizarListaDepartamentos();
