// Cambiar al primer "Hola Mundo" a "Adiós"
document.getElementById('primero').innerHTML = 'Adiós';

// Cambiar un encabezado a color naranja
document.getElementById('naranja').style.color = 'orange';

// Hacer clic para cambiar a color marrón
document.getElementById('clickeable').onclick = function() {
    this.style.color = 'brown';
};