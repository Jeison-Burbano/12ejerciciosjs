class shape{
    calcularArea(){
        return "No definido";
    }
}

class circulo extends shape{
    constructor(radio){
        super();
        this.radio = radio;
    }

    calcularArea(){
        return Math.PI * this.radio * this.radio;
    }
}

class triangulo extends shape{
    constructor(base, altura){
        super();
        this.base = base;
        this.altura = altura;
    }

    calcularArea(){
        return (this.base * this.altura) / 2;
    }
}

let circulo = new circulo(5);
let triangulo = new triangulo(10, 4);

console.log("Área del círculo:", circulo.calcularArea());
console.log("Área del triángulo:", triangulo.calcularArea());