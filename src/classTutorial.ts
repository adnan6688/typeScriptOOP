
class Animal {

    // name: string;
    // species: string;
    // sound: string;
    // price: number;


    constructor(public name: string, public species: string, public sound: string) {

        // this.name = name
        // this.species = species
        // this.sound = sound
        // this.price = 0
    }

    makeSound = () => {
        console.log(`${this.name} is making sound : ${this.sound}`)
    }

}

const ani1 = new Animal('Dogesh bhai', 'dog', 'gew gew')
const cat = new Animal('catesh bhai', 'cat', 'mew mew')
ani1.makeSound()
cat.makeSound()