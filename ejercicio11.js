// Clase BankAccount
class BankAccount{
    numCuenta;
    titular;
    saldo;

    constructor(numCuenta, titular, saldo){
this.numCuenta = numCuenta;
this.titular = titular;
this.saldo = saldo;
    }

    
    depositar(monto){
this.saldo = this.saldo + monto;
}

    
    retirar(monto){
this.saldo = this.saldo - monto;
}

   
    transferir(cuentaDestino, monto){
this.saldo = this.saldo - monto;
cuentaDestino.saldo = cuentaDestino.saldo + monto;
}

    
mostrar(){
return "Cuenta: " + this.numCuenta + " el Titular es: " + this.titular + "  Saldo: " + this.saldo;
}
}

let cuenta1 = new BankAccount("123", "jesus", 80000);
let cuenta2 = new BankAccount("456", "pedro", 40000);


cuenta1.depositar(80000);
cuenta1.retirar(40000);
cuenta1.transferir(cuenta2, 20000);


console.log(cuenta1.mostrar());
console.log(cuenta2.mostrar());