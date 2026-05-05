


class Student {


    name: string;
    age: number;
    address: string;

    constructor(name: string, age: number, address: string) {

        this.name = name
        this.age = age
        this.address = address
    }


    getSleeop(numHours: number) {

        console.log(`${this.name} ${numHours} gonta gumai `)
    }



}
const stu1 = new Student('Mr Mezba', 4, 'dhaka')
stu1.getSleeop(5)



class Teacher extends Student {

    designation: string;



    constructor(name: string, age: number, address: string, designation: string) {

        super(name, age, address) // call korlam student 
        this.designation = designation
    }

    getSleeop(numHours: number): void {
        console.log("kire")
    }
}

class SuperTeacher extends Teacher{

}




const tea1 = new Teacher('Rakib', 5, 'Dhaka,bd', 'Instructor')
const te2 = new SuperTeacher('kire',45,'bd','Main teacher')
console.log(tea1.getSleeop(6))
console.log(te2)