//Fuction return type

function add(num1:number,num2:number):number{
    return num1+num2

}
// console.log(add(10,20));


function greet(name:string):void{
    console.log(`Hii , ${name}`);
}

// let combineFunction:Function;
// combineFunction=add;
// combineFunction=greet;
// console.log(combineFunction(10,52))
//bad Practice





// ==>Good practice
let combineFunction:(a:number,b:number)=>number;
combineFunction=add;
console.log(combineFunction(1,1))





//Function type=>   Callbacks
// function addHandle(num1:number,num2:number,cb:(n:number)=>void){
//     const result=num1+num2;
//     cb(result);
// }
// addHandle(10,250,(result :number)=>{
//     console.log(result)
// })


//OR
// type CB=(n:number)=>void;
// function addHandle(num1:number,num2:number,cb:CB){
//     const result=num1+num2;
//     cb(result);
// }
// addHandle(10,250,(result :number)=>{
//     console.log(result)
// })


