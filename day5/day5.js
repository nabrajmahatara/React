// //arrAY
// array.forEach(function(value, index, array){
//     //runs once per item
// })


// //forEach
// const scores =[90,60,70]
// for (const score of scores){
//     console.log(score)
// }

// const name ="Roblox"
// for (names of name){
//     console.log(names)
// }


// //for..in
// for (const key in object){
//     //key is the property name
// }


// const student ={
//     name: "Samrat",
//     age: 22,
//     profession: "Student"
    
// };
// // for (const key in  student){
// for (const key in  student){
//         // console.log(student)
//         console.log(student[key])
//     }


  //map function exmple
  const numbers =[2,4,6,8]

  const squaredNumbers= numbers.map ((num) => num*num);
  console.log(squaredNumbers)  
  console.log("the original number is " , {numbers})

  //filter function

  const evenNumbers =numbers.filter((num) => num % 2==0);
  console.log(evenNumbers);

  const sum = numbers.reduce((accumulator,currentValue )=> accumulator + currentValue, 1);
  console.log(sum)


  

