document.addEventListener('DOMContentLoaded', () => {
    const formularioTareas = document.getElementById('formulario-tareas');
    const inputTarea = document.getElementById('input-tarea');
    const listaTareas = document.getElementById('lista-tareas');

    const guardarTareas = () => {
        localStorage.setItem('htmlDeTareas', listaTareas.innerHTML);
    };

    const cargarTareas = () => {
        const tareasGuardadas = localStorage.getItem('htmlDeTareas');
        if (tareasGuardadas) {
            listaTareas.innerHTML = tareasGuardadas;
        }
    };

    const agregarEventoClick = (tarea) => {
        tarea.addEventListener('click', function() {
            this.classList.toggle('completed');
            guardarTareas();
        });
    };

    formularioTareas.addEventListener('submit', (evento) => {
        evento.preventDefault();
        const textoTarea = inputTarea.value.trim();
        if (textoTarea) {
            const nuevaTarea = document.createElement('li');
            nuevaTarea.textContent = textoTarea;
            agregarEventoClick(nuevaTarea);
            listaTareas.appendChild(nuevaTarea);
            inputTarea.value = '';
            guardarTareas();
        }
    });

    cargarTareas();

    const tareasExistentes = listaTareas.getElementsByTagName('li');
    for (let i = 0; i < tareasExistentes.length; i++) {
        const tarea = tareasExistentes[i];
        agregarEventoClick(tarea);
    }
});