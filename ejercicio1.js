class Persona{
nombre;
edad;
pais;

    constructor(nombre, edad, pais){
    this.nombre = nombre;
    this.edad = edad;
    this.pais = pais;
    }

    mostrarDetalles(){
    return "Nombre: " + this.nombre + 
     " Edad: " + this.edad + 
     " País: " + this.pais;
    }
}

let persona1 = new Persona("Juan", 25, "Colombia");
let persona2 = new Persona("Maria", 30, "México");


console.log(persona1.mostrarDetalles());
console.log(persona2.mostrarDetalles());