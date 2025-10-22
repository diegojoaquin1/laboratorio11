let suma = 0;
let nvalidas = 0;

for (let i = 0; i < 5; i++) {
    let input = prompt("Ingresar nota (0-20)");
    let nota = Number(input);

    if (!isNaN(nota) && nota >= 0 && nota <= 20) {
        suma += nota;
        nvalidas++;
    } else {
        alert("Nota inválida (debe ser un número entre 0 y 20)");
        i--;
    }
}
let promedio = suma / nvalidas;
console.log("El promedio de tus notas es: " + promedio.toFixed(2));
