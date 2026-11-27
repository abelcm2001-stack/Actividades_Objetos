class CajaFuerte {
    #codigo;   // propiedad privada: solo se puede usar dentro de la clase

    constructor(propietario, codigoInicial) {
        this.propietario = propietario; 
        this.#codigo = codigoInicial;
    }

    verCodigo() {
        return this.#codigo;
    }

    cambiarCodigo(nuevoCodigo) {
        if (/^[0-9]{4}$/.test(nuevoCodigo)) {
            this.#codigo = nuevoCodigo;
            console.log("Código cambiado correctamente");
        } else {
            console.error("El código debe tener 4 dígitos");
        }
    }
}

const miCaja = new CajaFuerte("Ana", 1234);

console.log(`Propietaria: ${miCaja.propietario}`);   // Ana
console.log(`Código actual: ${miCaja.verCodigo()}`); // 1234

miCaja.cambiarCodigo(5678);
console.log(`Código nuevo: ${miCaja.verCodigo()}`);  // 5678

// console.log(miCaja.#codigo);
// Si quito el comentario da un error (SyntaxError) y no se ejecuta nada del archivo.

console.log(miCaja.codigo);   // undefined: codigo sin # no existe fuera de la clase.