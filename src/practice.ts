
type CartItem = {
    name: string;
    price: number;
    quantity?: number;
};



const calculateTotal = (item: CartItem) => {
    const { price, quantity = 1 } = item
    return `(${price * quantity})`
}

const item1 = {
    name: 'Chips',
    quantity: 4,
    price: 400
}




const item2 = {
    name: 'Chips',
    price: 400
}
const ans = calculateTotal(item1)
const ans1 = calculateTotal(item2)






type Person = { name: string; age: number };
type JobDetails = { role: string; salary: number };


type Employee = Person & JobDetails // intersection type







const getProfile = (user: Employee) => {

    return `Name : ${user.name} , Role : ${user.role}`

}
const user1 = {

    name: 'Habib',
    age: 45,
    role: 'USER',
    salary: 500
}

const res1 = getProfile(user1)





type UserResponse = {
    info?: {
        address?: {
            zipCode?: string;
        }
    }
};



const getZipCode = (info: UserResponse): string => {
    return info.info?.address?.zipCode ?? "00000";
}



const userInfo: UserResponse = {

    info: {
        address: {
            zipCode: ''
        }
    }
}
const res = getZipCode(userInfo)
console.log(res)



let secretValue: unknown = "typescript is awesome";


console.log((secretValue as string).toUpperCase())



const Loglength = <T extends { length: number }>(input: T) => {

    console.log(input)
}

const l = {
    name: 'Adnan',
    length: 5
}
console.log(Loglength(l))





const getProductProp = <T, k extends keyof T>(Obj: T, Key: k) => {


    return Obj[Key]


}


const product = {
    id: 101,
    name: "Keyboard",
    price: 50
};


const productPropValue = getProductProp(product, 'name')
console.log(productPropValue)


const Colors = {
    Primary: "RED",
    Secondary: "BLUE"
} as const;


type ValidColor = typeof Colors[keyof typeof Colors]


const setColor = (c : ValidColor )=>{
 
    console.log(c)

}
const f = setColor('BLUE')