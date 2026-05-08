class Producto{
    constructor(nombre, precio){
        this.nombre = nombre;
        this.precio = precio;
    }

    total(cantidad){
    return "Producto: " + this.nombre +  " Cantidad: " + cantidad +  " Total: " + (this.precio * cantidad);
    }
}

class personalCareProducto extends Producto{
    constructor(nombre,precio,garantia){
        super(nombre, precio);
        this.garantia = garantia;
    }

    total(cantidad){
    return "Producto: " + this.nombre + " Cantidad: " + cantidad + " Total: " + (this.precio * cantidad) + " Garantía: " + this.garantia + " años";
    }
}

let jabon = new ProductoCuidadoPersonal("jabon", 9000, 1);
console.log(jabon.total(7));