// Aquí creo un objeto llamado persona con tres datos.
let persona = {
    nombre: "Ana",
    edad: 28,
    trabajo: "Ingeniera"
};

// Así muestro por consola el nombre y la edad de la persona.
console.log(persona.nombre);
console.log(persona.edad);

//Añado una propiedad nueva llamada pais y le asigno el valor España.
persona.pais = "España";

// Con delete elimino del objeto la propiedad trabajo.
delete persona.trabajo;

//Console.log persona para que se muestran todas sus propiedades actuales.
console.log(persona);

// De esta manera también puedo mostrar la edad de la persona.
console.log(persona["edad"]);