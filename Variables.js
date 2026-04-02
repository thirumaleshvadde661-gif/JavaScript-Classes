// Variables are used to store data so we can use it later in our program.
// There are three variables in JavaScript 
// Var, Let and Constent
// var was used in older versions of JavaScript, and it has function scope.
// let was introduced in ES6, and it has block scope. It can be updated but cannot be re-declared within the same scope.
// const was introduced in ES6, and it has block scope. It cannot be updated or re-declared, so it is used for constant values.

var x = 10; 
var x = 20; // re-declaration allowed
    x = 30; // update allowed
console.log(x); // 30

let a = 2;
// let a = 5; re-declaration is not allowed
    a = 5;
console.log(a); //5

const b = 25;
// const b = 30; re-declaration not allowed
   // b = 30; update not allowed
console.log(b); // 25