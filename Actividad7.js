// Clase base Vehicle: guarda el nombre del vehículo.
class Vehicle {
    constructor(name) {
        this.name = name;
    }

    // Muestra el mensaje genérico de movimiento.
    move() {
        console.log(`${this.name} se está moviendo`);
    }
}

// Car hereda de Vehicle y añade la propiedad model.
class Car extends Vehicle {
    constructor(name, model) {
        // Inicializa name usando el constructor de la clase base.
        super(name);
        this.model = model;
    }

    // Sobrescribe el move() de Vehicle
    move() {
        console.log(`${this.name} is Rolling out!`);
    }

    // Muestra el nombre y el modelo del coche.
    info() {
        console.log(`Nombre: ${this.name}, Modelo: ${this.model}`);
    }
}

// Crea el coche solicitado y ejecuta sus métodos.
const myCar = new Car("Toyota", "BZ4X");
myCar.move();
myCar.info(); 