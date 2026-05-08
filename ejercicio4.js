class BankAccount{
    constructor(numeroCuenta, saldo){
        this.numeroCuenta = numeroCuenta;
        this.saldo = saldo;
    }

    depositar(monto){
        this.saldo = this.saldo + monto;
    }

    retirar(monto){
        this.saldo = this.saldo - monto;
    }
}

let cuenta1 = new BankAccount("001", 1000);
let cuenta2 = new BankAccount("002", 500);

cuenta1.depositar(200);
cuenta1.retirar(100);

cuenta2.depositar(100);
cuenta2.retirar(50);

console.log("Cuenta 1 saldo:", cuenta1.saldo);
console.log("Cuenta 2 saldo:", cuenta2.saldo);