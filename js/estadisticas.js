// ============================================
// PAGINA DE ESTADISTICAS
// ============================================

// Obtener referencias a los elementos del DOM
const listaEmpleados = document.getElementById('listaEmpleados');
const promedioEdadesSpan = document.getElementById('promedioEdades');
const totalEmpleadosSpan = document.getElementById('totalEmpleados');

// Funcion para cargar empleados desde localStorage
function cargarEmpleados() {
    const guardados = localStorage.getItem('empleados');
    if (guardados) {
        return JSON.parse(guardados);
    }
    return [];
}

// Función para calcular el promedio de edades (entero)
function calcularPromedioEdades(empleados) {
    if (empleados.length === 0) {
        return 0;
    }
    let sumaEdades = 0;
    for (let i = 0; i < empleados.length; i++) {
        sumaEdades += empleados[i].edad;
    }
    // Redondear a entero
    return Math.round(sumaEdades / empleados.length);
}

// Funcion para actualizar la lista de empleados en el DOM
function actualizarListaEmpleados() {
    const empleados = cargarEmpleados();
    
    // Limpiar la lista actual
    listaEmpleados.innerHTML = '';
    
    if (empleados.length === 0) {
        const li = document.createElement('li');
        li.textContent = 'No hay empleados registrados';
        li.style.textAlign = 'center';
        li.style.color = '#888';
        li.style.fontStyle = 'italic';
        listaEmpleados.appendChild(li);
        return;
    }
    
    // Recorrer el array de empleados y crear los elementos li
    empleados.forEach(empleado => {
        const li = document.createElement('li');
        li.textContent = empleado.nombreCompleto + ' (N° ' + empleado.numero + ') - Edad: ' + empleado.edad + ' años - Antiguedad: ' + empleado.antiguedad + ' años';
        listaEmpleados.appendChild(li);
    });
}

// Funcion para actualizar las estadisticas
function actualizarEstadisticas() {
    const empleados = cargarEmpleados();
    const total = empleados.length;
    const promedio = calcularPromedioEdades(empleados);
    
    totalEmpleadosSpan.textContent = total;
   promedioEdadesSpan.textContent = promedio.toFixed(0); //ENTERO
}

// Funcion para refrescar todos los datos
function refrescarDatos() {
    actualizarListaEmpleados();
    actualizarEstadisticas();
}

// Boton para volver al registro
const volverRegistroBtn = document.getElementById('volverRegistroBtn');
volverRegistroBtn.addEventListener('click', () => {
    window.location.href = 'index.html';
});

// Boton para refrescar datos
const refrescarBtn = document.getElementById('refrescarBtn');
refrescarBtn.addEventListener('click', () => {
    refrescarDatos();
    alert('Datos actualizados correctamente');
});

// Inicializar la pagina
refrescarDatos();
