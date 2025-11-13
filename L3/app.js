//UNION
//LITERAL TYPES
//TYPES ALIAS / SURTON TYPES
var user = {
    name: "Pranay",
    age: 25,
    skills: ["cricket", "Tennis"]
};
console.log("Hello im ".concat(user.name));
function greet(user) {
    console.log("Hello My Name is ".concat(user.name));
}
greet(user);
