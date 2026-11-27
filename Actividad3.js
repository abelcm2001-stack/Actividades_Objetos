// Creamos el objeto usuario1
let usuario1 = {
    nombre: "Carlos",
    edad: 25,
    email: "carlos@gmail.com"
};

// Creamos usuario2 como copia por referencia
let usuario2 = usuario1;

// Modificamos una propiedad de usuario2
usuario2.edad = 30;

// Mostramos los dos objetos
console.log(usuario1);
console.log(usuario2);

// Creamos una copia de usuario1 utilizando Object.assign
let usuario3 = Object.assign({}, usuario1);

// Modificamos una propiedad de usuario3
usuario3.nombre = "Pedro";

// Mostramos los dos objetos para comprobar que son diferentes
console.log(usuario1);
console.log(usuario3);