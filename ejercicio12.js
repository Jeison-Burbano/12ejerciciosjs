class Universidad{
    nombre;
    departamentos;

    constructor(nombre){
        this.nombre = nombre;
        this.departamentos = [];
    }

    
    agregarDepartamento(departamento){
        this.departamentos.push(departamento);
    }

    
    mostrarDepartamentos(){
        return "Universidad: " + this.nombre + "  Departamentos: " + this.departamentos;
    }
}


let uni1 = new Universidad("Universidad Nacional");


uni1.agregarDepartamento("Contaduría");
uni1.agregarDepartamento("Artes");
uni1.agregarDepartamento("Psicología");
uni1.agregarDepartamento("Ciencias Sociales");
uni1.agregarDepartamento("Química");
uni1.agregarDepartamento("Sistemas");



console.log(uni1.mostrarDepartamentos());

delete uni1.departamentos[4];
delete uni1.departamentos[0];


console.log(uni1.mostrarDepartamentos());