//**variables**, **loops**, and **arrays**
const items =["Milk", "Bread", "Eggs", "Coffee", "Butter"];
const prices =[2.5,1.8,3.2,6.0,4.4]

// let total = 0
// for (let i= 0; i < prices.length; i++ ) {
//     console.log(`${items [i]}, $${prices[i].toFixed(2)} `);
//     total +=prices[i];

// }
// console.log(`total is: ${total}`);

// //`map`, `filter`, and `reduce`
// const cart = [
//    { name: "Milk",   price: 2.5 },
//    { name: "Bread",  price: 1.8 },
//    { name: "Eggs",   price: 3.2 },
//    { name: "Coffee", price: 6.0 },
//    { name: "Butter", price: 4.4 },
// ];

// //map 
// const cartItems = cart.map(item => `${item.name} - $${item.price.toFixed(2)}`);
// cart.forEach(line => console.log(line));

// //reduce
// const cartItems1 =cart.reduce((sum, item) => sum + item.price, 0);
// console.log(`total is: ${total}`);

// //filter
// const cart1 = [
//    { name: "Eggs",   price: 3.2 },
//    { name: "Coffee", price: 6.0 },
//    { name: "Butter", price: 4.4 },
// ];

// const expensiveItems = cart1.filter(item => item.price > 3.00);
// console.log(`Number of items over $3.00: ${expensiveItems.length}`);


// //loop for each
// cart.forEach((items,i) =>{

//  console.log(`${i + 1}. ${items.name} - $${items.price.toFixed(2)}`);
// });

// //for..of
// for (const item of cart) {
//   total += item.price;
// }

// console.log(`Total: $${total.toFixed(2)}`);

// //for..in
// const item = cart[0];

// for (const key in item) {
//   console.log(`${key}: ${item[key]}`);
// }


// let total = 0;

// function add(price){
//   total=total+price
// }
// add(5)
// add(10)
// console.log(total)

// const cart = [
//   { name: "Milk",   price: 2.5 },
//   { name: "Bread",  price: 1.8 },
//   { name: "Eggs",   price: 3.2 },
//   { name: "Coffee", price: 6.0 },
//   { name: "Butter", price: 4.4 },
// ];

function calculateTotal(cart) {
  let total = 0;
  for (const item of cart) {
    total += item;
  }
  return total;
}
const totalPrice = calculateTotal([1,2,3,4,5,6]);
console.log(`Total: $${totalPrice.toFixed(2)}`);


