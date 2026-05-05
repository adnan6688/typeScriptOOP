
class Person {

    id: string;
    name: string;
    protected balance: number;



    constructor(id: string, name: string, balance: number) {
        this.id = id
        this.name = name
        this.balance = balance
    }

    addBalance(id: string, amount: number) {

        if (this.id !== id) {
            console.log(`${this.name} user id does not match!`)
            return
        }
        this.balance = this.balance + amount
        console.log(`Your Balance is ${this.balance}`)
    }
}


class Student extends Person {


    test() {

        this.balance = 5
    }

}

const p1 = new Person('45', 'Golam Faruk Adnan', 50)
p1.addBalance('45', 600)