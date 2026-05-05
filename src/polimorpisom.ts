

// polymorphism




class Person {


    getSleep() {
        console.log(`I am a normal person`)
    }
}


class Student extends Person {




    getSleep() {
        console.log(`I am a student person`)
    }
}

const s = new Student()

s.getSleep()