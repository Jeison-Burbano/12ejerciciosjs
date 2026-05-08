class employee{
    constructor(nombre,salario){
        this.nombre=nombre;
        this.salario=salario;
    
    }
    calcularSalarioAnual(){
        return this.salario*12
    }

}
class manager extends employee{
    constructor(nombre,salario,departamento,bono){
        super (nombre,salario)
        this.departamento=departamento
        this.bono=bono
    }
    calcularSalarioAnual(){
        return( this.salario*12) + this.bono
    }
    
}
let gerente1 = new manager("Carlos", 2000, "Ventas", 5000);
let gerente2 = new manager("jader",4000,"administrador",7000)

console.log(gerente1.nombre + " gana al año: " + gerente1.calcularSalarioAnual());
console.log(gerente2.nombre + "gana al año " + gerente2 . calcularSalarioAnual());