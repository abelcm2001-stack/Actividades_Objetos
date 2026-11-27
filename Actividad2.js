// Creamos el objeto persona
let persona = {nombre: "Ana", edad: 28, pais: "España"};

// Comprobamos si existe la propiedad nombre
if ("nombre" in persona) {
    console.log("La propiedad nombre existe");
} else {
    console.log("La propiedad nombre no existe");
}

// Comprobamos si existe la propiedad apellido
if ("apellido" in persona) {
    console.log("La propiedad apellido existe");
} else {
    console.log("La propiedad apellido no existe");
}

// Recorremos todas las propiedades del objeto
Object.keys(persona).forEach(function(clave) {
    console.log("Clave: " + clave + " Valor: " + persona[clave]);
});


