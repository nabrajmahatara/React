// //spread operator (...)
// const arr1 = [1, 2, 3,10];
// const arr2 = [8, 4, 5,6];
// console.log(Math.max(...arr2))
// const arr=[...arr1,...arr2]
// const arrayCopy=[...arr2,...arr1]
// arrayCopy.push(15)
// console.log(arrayCopy)
// console.log(arr)
// console.log(arr1)
// // console.log(array)

// const person ={
//     name:"Nabraj",
//     age:20
// }
// const profession={
//     name:"Samrat",
//     Gender:"Male"
// }
// const ppp={...person}
// console.log(ppp)
// const prof={...profession, ...person}// if same key like name and name first overrides
// console.log(prof)

// //Rest operator
// function sum(a,b){
//     return a+b;
// }
// console.log(sum(7,8))

// // function sumAll (...numbers){
// //     return numbers
// // }

const medal=["gold", "silver", "Bronze", "iron"];
const [winner, ...other]=medal;
console.log(winner);
console.log(other);

//rest with object destructuring
const user={
    name:"Nabraj",
    age:20,
    password:"Secret"     }
    
const {name, ...rest}=user;
console.log(name);
console.log(rest);  


//optional chaining(?.)

//Nullish Coalescing(??)









