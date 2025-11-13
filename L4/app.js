//Fuction return type
function add(num1, num2) {
    return num1 + num2;
}
// console.log(add(10,20));
function greet(name) {
    console.log("Hii , ".concat(name));
}
// let combineFunction:Function;
// combineFunction=add;
// combineFunction=greet;
// console.log(combineFunction(10,52))
//bad Practice
// ==>Good practice
var combineFunction;
combineFunction = add;
console.log(combineFunction(1, 1));
function addHandle(num1, num2, cb) {
    var result = num1 + num2;
    cb(result);
}
addHandle(10, 250, function (result) {
    console.log(result);
});
