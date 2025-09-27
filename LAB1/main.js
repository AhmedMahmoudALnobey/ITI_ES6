const arr=[1,2,3,4];
console.log(arr.map((num)=>num*num));
//************************************************************************* 
const arr1=[1,2,3,4,5,6,7,8,9];
console.log(...arr1);
//**************************************************************************
const bb = (name,greet="hello")=>{console.log(`${greet} from ${name}`)}
bb("taha");
//************************************************************************** 
const person = { name: "Alice", address: { street: "123 Main St", city: "Los Angeles", country: "USA" } };
function print(person){
    let {city}=person.address
    console.log(city)
}
print(person)
//************************************************************************************************************
// const map=new Map()
// map.set("name","ahmed");
// map.set("age",22);
// map.set("skills","ES6");
// console.log(map.entries());
arr=[11,1,1,1,1]
const set= new Set(arr)
console.log(set);

