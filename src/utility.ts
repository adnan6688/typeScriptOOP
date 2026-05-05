
interface Todo {
    title: string,
    description: string
}


// partial type
const fieldsToUpload = (todo: Todo, updateFields: Partial<Todo>) => {
    return { ...todo, ...updateFields }
}
const todoData = {
    title: 'Oi kire',
    description: 'Kire kmn asos'
}
const ans = fieldsToUpload(todoData, { description: ' asos' })
console.log("Partial Type", ans)






// required type
type Props = {
    a?: number;
    b?: number;
}
const obj: Props = { a: 5 }
const obj1: Required<Props> = { a: 5, b: 6 }



// read only
const myTodo: Readonly<Todo> = {
    title: 'asdfsadf',
    description: 'asfsdfasdf'
}

console.log("Read Only",myTodo)