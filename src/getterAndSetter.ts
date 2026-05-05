// getter
// setter




class Bank {

    balance: number;


    constructor(balance: number) {
        this.balance = balance
    }

    set addBalance(amount: number) {

        this.balance += amount
    }



    get myAccount (){

        return this.balance
    }

}
const mybank = new Bank(500)

mybank.addBalance = 500

console.log(mybank,mybank.myAccount)