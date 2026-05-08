class book{
  constructor(titulo,autor){
    this.titulo=titulo
    this.autor=autor
    this.año=this.año
  }
  detallesLibro(){
    return this.titulo+this.autor+this.año+this.precio
  }
  
}
class Ebook extends book{
constructor(titulo,autor,año,precio){
super(titulo,autor,año)
this.precio=precio
}
detallesLibro(){
    return super. detallesLibro() + " Precio: $" + this.precio;
    }
}

let libroDigital = new Ebook(" en agosto nos vemos", " gabriel garcia marquez", 2023, 100.000);

console.log(libroDigital.detallesLibro())