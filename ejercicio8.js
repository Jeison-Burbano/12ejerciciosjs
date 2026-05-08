class Animal{
    constructor(especie, sonido){
        this.especie = especie;
        this.sonido = sonido;
    }

    reproducirSonido(){
        return "El " + this.especie + " hace: " + this.sonido;
    }
}

class Perro extends Animal{
    constructor(especie, sonido, color){
        super(especie, sonido);
        this.color = color;
    }

    reproducirSonido(){
        return "El perro de color " + this.color + 
        " hace: " + this.sonido;
    }
}

let miPerro = new Perro("perro", "guau", "negro");

console.log(miPerro.reproducirSonido());