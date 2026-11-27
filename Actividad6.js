// Creamos el objeto cuentaBancaria
let cuentaBancaria = {
    saldo: 1000,

    // Creamos el método toString
    toString: function() {
        return "Saldo: " + this.saldo + " EUR";
    }
};

// Mostramos el objeto por consola
console.log(cuentaBancaria.toString());

