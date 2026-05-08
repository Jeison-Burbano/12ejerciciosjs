class Vehiculo{
    marca;
    modelo;
    año;

    constructor(marca, modelo, año){
        this.marca = marca;
        this.modelo = modelo;
        this.año = año;
    }

    mostrarDetalles(){
        return "Marca: " + this.marca + 
               " Modelo: " + this.modelo + 
               " Año: " + this.año;
    }
}

class Coche extends Vehiculo{
    puertas;

    constructor(marca, modelo, año, puertas){
        super(marca, modelo, año);
        this.puertas = puertas;
    }

    mostrarDetalles(){
        return super.mostrarDetalles() + 
               " Puertas: " + this.puertas;
    }
}

let miCoche = new Coche("Toyota", "Corolla", 2022, 4);

console.log(miCoche.mostrarDetalles());