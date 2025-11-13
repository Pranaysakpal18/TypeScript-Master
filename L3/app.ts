//UNION
//LITERAL TYPES
//TYPES ALIAS / SURTON TYPES



// //Union --|-->Pipe in typescript
// function combine(num1 :number | string,num2:number | string){
//     let result;
//     if(typeof num1 === "number" && typeof num2 ==="number"){
//         result =num1+num2
//     }else{
//         result=num1.toString()+num2.toString()
//     }
//     return result;
// }
// let numCombine=combine(10,20)
// let StringCombine=combine("Hello"," Friends")
// console.log(numCombine,StringCombine);








//LITERAL TYPES
// function combine(num1 :number | string,num2:number | string ,conversiontype:"as-number" | "as-string"){
//     let result;
//     if(typeof num1 === "number" && typeof num2 ==="number" || conversiontype ==="as-number"){
//         result =+num1+ +num2
//     }else{
//         result=num1.toString()+num2.toString()
//     }
//     return result;
// }
// let numCombine=combine("10",20,"as-number");
// let numCombinewithstring=combine(10,80,"as-number")
// let StringCombine=combine("Hello"," Friends","as-string")
// console.log(numCombine,StringCombine,numCombinewithstring);









// //TYPES ALIAS / SURTON TYPES
// type Combinable=number | string;
// type ConversioType= "as-number" | "as-string"

// function combine(num1 :Combinable ,num2:Combinable ,conversiontype:ConversioType){
//     let result;
//     if(typeof num1 === "number" && typeof num2 ==="number" || conversiontype ==="as-number"){
//         result =+num1+ +num2
//     }else{
//         result=num1.toString()+num2.toString()
//     }
//     return result;
// }
// let numCombine=combine("10",20,"as-number");
// let numCombinewithstring=combine(10,80,"as-number")
// let StringCombine=combine("Hello"," Friends","as-string")
// console.log(numCombine,StringCombine,numCombinewithstring);







//TYPES ALIAS / SURTON TYPES---Another Example
// type Users={
//     name:string;
//     age:number;
//     skills:string[]
// }



// const user:Users={
//     name:"Pranay",
//     age:25,
//     skills:["cricket","Tennis"]
// }
// console.log(`Hello im ${user.name}`)


// function greet(user:Users){
//     console.log(`Hello My Name is ${user.name}`)
// }
// greet(user)










