class Rectangle{
    ancho;
    alto;

    constructor(ancho, alto){
        this.ancho = ancho;
        this.alto = alto;
    }

    calcularArea(){
        return this.ancho * this.alto;
    }

    calcularPerimetro(){
        return 2 * (this.ancho + this.alto);
    }
}

let rectangulo = new Rectangle(10, 5);

console.log("Área:", rectangulo.calcularArea());
console.log("Perímetro:", rectangulo.calcularPerimetro());