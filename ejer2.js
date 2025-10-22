function clasificarEdad() {
    let input = prompt("Ingresar nota (0-20)");
    let edad = Number(edad);

    let categoria;
    if (edad < 12) {
        categoria = "Niño";
    } else if (edad >= 12 && edad <= 17) {
        categoria = "Adolescente";
    } else if (edad >= 18 && edad <= 59) {
        categoria = "Adulto";
    } else {
        categoria = "Adulto mayor";
    }
    console.log(`Edad: ${edad} años - Categoría: ${categoria}`);
    return categoria;
}
