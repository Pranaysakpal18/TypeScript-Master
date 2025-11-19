// interface Person{  //type and interface same hota hai only type me = dena padta hai 
//     name:string;
//     age:number;
//     greet(text:string):void
// }

// let user:Person;

// user={
//     name:"Pranay",
//     age:21,
//     greet(text):void{
//         console.log(`${text} ${this.name}`);
        
//     }
// }
// console.log(user);
// user.greet("Hii Im")








// interface Greetable{
//     name:string;
//     greet(text :string):void;
// }

// class Person implements Greetable{
//     name: string;
//     constructor(n:string){
//         this.name=n;
//     }
//     greet(text:string):void{
//         console.log(`${text} ${this.name}`);
        
//     }
// }
// const p1=new Person("Pranay")
// p1.greet("Hii My Name is")













//ReadOnly
// interface Greetable{
//      readonly name:string;    //private protected use nahi kar sakte only class me hi use kar sakte hai 
//     greet(text :string):void;
// }
//  class Person implements Greetable{
//     name: string;
//     constructor(n:string){
//         this.name=n;
//     }
//     greet(text:string):void{
//         console.log(`${text} ${this.name}`);
        
//     }
// }

// let user1:Greetable;
// user1=new Person("Patel");
// // user1.name="Hiuidwuhdu"
// user1.greet("hiii")









//Extending Interface
// interface Named{
//     readonly name:string;
// }

// interface Greetable extends Named{
//     greet(text:string):void;
// }

// class Person implements Greetable{
//     name: string;
//     constructor(n:string){
//         this.name=n;
//     }
//     greet(text: string): void {
//         console.log(`${text} ${this.name}`);
        
//     }
// }
// let user1:Greetable;
// user1=new Person("Patel")
// console.log(user1);









//Some example with With Type and normal
// type addFun=(a:number ,b:number)=>number;   ====>With type

interface addFun{
    (a:number,b:number):number;
}

let add:addFun;

add=(n1:number,n2:number)=>{
    return n1+n2
}
console.log(add(10,20))






//Optional
// interface Named{
//     readonly name:string;
//     outputName ?:string

// }
// class Person implements Named{
//     name: string;
//     constructor(n:string){
//         this.name=n;
//     }
// }















