//object,Array,Tuple,Enum
//Object
// const person:{
//     firstName:string;
//     age:number;
// }={
//     firstName:"Pranay",
//     age:28,
// }
// console.log(person);
// Array
// const person:{
//     firstName:string;
//     age:number;
//     skills:string[];
// }={
//     firstName:"Pranay",
//     age:28,
//     skills:["React","Node"]
// }
// let favLanguage1:string[];
// favLanguage1=["Hindi","Marathi"];
// let favLanguage2:any[];
// favLanguage2=["Hindi","Marathi",10,true];
// console.log(person.skills);
//Tuple
// const person:{
//     firstName:string;
//     age:number;
//     skills:string[];
//     products:[number,string,boolean]
// }={
//     firstName:"Pranay",
//     age:28,
//     skills:["React","Node"],
//     products:[1,"Mobile",true]
// }
//Enum
var Role;
(function (Role) {
    Role[Role["ADMIN"] = 0] = "ADMIN";
    Role[Role["AUTHOR"] = 1] = "AUTHOR";
    Role[Role["READ_USER_ONLY"] = 2] = "READ_USER_ONLY";
})(Role || (Role = {}));
;
var person = {
    name: "patel",
    age: 25,
    skills: ["React", "Node"],
    products: [10, "Macbook"],
    role: Role.READ_USER_ONLY
};
if (person.role === Role.ADMIN) {
    console.log("Admin");
}
else if (person.role === Role.AUTHOR) {
    console.log("Author");
}
else if (person.role === Role.READ_USER_ONLY) {
    console.log("READ_USER_ONLY");
}
