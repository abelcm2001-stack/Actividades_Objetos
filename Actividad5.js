// Creamos un símbolo llamado id
let id = Symbol("id");

// Creamos el objeto empleado
let empleado = {
    nombre: "Laura",
    edad: 30
};

// Añadimos la propiedad id utilizando el símbolo
empleado[id] = 12345;

// Mostramos el objeto completo
console.log(empleado);

// Recorremos las propiedades con for...in
for (let clave in empleado) {
    console.log(clave + ": " + empleado[clave]);
}

// Accedemos directamente a la propiedad id
console.log(empleado[id]);