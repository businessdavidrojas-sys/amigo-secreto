// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

// Array para guardar los nombres de los amigos
let amigos = [];

// Función para agregar un amigo a la lista
function agregarAmigo() {
    // Obtener el elemento input y su valor
    let input = document.getElementById('amigo');
    let nombre = input.value;
    
    // Limpiar espacios en blanco
    nombre = nombre.trim();
    
    // Verificar que no esté vacío
    if (nombre == '') {
        alert('Por favor, escribe un nombre.');
        return;
    }
    
    // Verificar que no esté repetido
    for (let i = 0; i < amigos.length; i++) {
        if (amigos[i] == nombre) {
            alert('Este nombre ya está en la lista.');
            input.value = '';
            return;
        }
    }
    
    // Agregar el nombre al array
    amigos.push(nombre);
    
    // Limpiar el campo de texto
    input.value = '';
    
    // Mostrar la lista actualizada
    mostrarLista();
    
    // Limpiar resultado anterior
    limpiarResultado();
}

// Función para mostrar la lista de amigos en pantalla
function mostrarLista() {
    let lista = document.getElementById('listaAmigos');
    lista.innerHTML = '';
    
    // Recorrer el array y crear elementos para cada amigo
    for (let i = 0; i < amigos.length; i++) {
        let elemento = document.createElement('li');
        elemento.className = 'amigo-item';
        elemento.innerHTML = amigos[i] + ' <button onclick="eliminarAmigo(' + i + ')" class="btn-eliminar">×</button>';
        
        lista.appendChild(elemento);
    }
}

// Función para eliminar un amigo de la lista
function eliminarAmigo(posicion) {
    // Preguntar si está seguro
    let confirmacion = confirm('¿Quieres eliminar a ' + amigos[posicion] + '?');
    
    if (confirmacion) {
        // Eliminar el elemento en la posición indicada
        amigos.splice(posicion, 1);
        
        // Actualizar la lista en pantalla
        mostrarLista();
        
        // Limpiar resultado
        limpiarResultado();
    }
}

// Función para sortear un amigo secreto
function sortearAmigo() {
    // Verificar que haya al menos un amigo
    if (amigos.length == 0) {
        alert('Primero agrega algunos amigos a la lista.');
        return;
    }
    
    // Generar un número aleatorio
    let numeroAleatorio = Math.floor(Math.random() * amigos.length);
    
    // Obtener el amigo en esa posición
    let amigoGanador = amigos[numeroAleatorio];
    
    // Mostrar el resultado
    mostrarResultado(amigoGanador);
}

// Función para mostrar el resultado del sorteo
function mostrarResultado(nombre) {
    let resultado = document.getElementById('resultado');
    resultado.innerHTML = '<li>El amigo secreto es: ' + nombre + '</li>';
}

// Función para limpiar el resultado
function limpiarResultado() {
    let resultado = document.getElementById('resultado');
    resultado.innerHTML = '';
}

// Función para agregar con la tecla Enter
function permitirEnter() {
    let input = document.getElementById('amigo');
    
    input.addEventListener('keypress', function(event) {
        if (event.key == 'Enter') {
            agregarAmigo();
        }
    });
}

// Ejecutar cuando la página esté lista
window.onload = function() {
    permitirEnter();
    
    // Poner el cursor en el campo de texto
    document.getElementById('amigo').focus();
};