// //Basic Class
// class Department{
//     name:string;
//     constructor(n:string){
//         this.name=n;
//     }
//     descripe(){
//         console.log("Department",this.name);
//     }
// }
// const accounting=new Department("Accounting")
// accounting.descripe()
// const accountingCopy={
//     describe:accounting.descripe
// }
// console.log(accountingCopy)
//Private and Public Access Modifiers
// class Department{
//     // public name:string;  //Bydefault Public hota hai lagao ya mat lagao
//     // private employee:string[]=[];
//     constructor(public name:string,private employee:string[]=[]){ //Ye direct yese bhi likh sakte ho shortHand
//         // this.name=n;
//         //or we can put empty emp here also like => this.employees=[];
//     }
//     descripe(){
//         console.log("Department",this.name);
//     }
//     addEmployees(emp:string){
//         this.employee.push(emp);
//     }
//     printEmployeeInformation(){
//         console.log('Number of emp :',this.employee.length);
//         console.log(this.employee);
//     }
// }
// const accounting=new Department("Accounting",[])
// accounting.descripe();
// accounting.addEmployees("Pranay")
// accounting.addEmployees("Vikrant")
// accounting.printEmployeeInformation()
// // accounting.employee=["Xyz"]
// accounting.printEmployeeInformation()
//ReadOnly
// class Department{
//     public name:string;  //Bydefault Public hota hai lagao ya mat lagao
//     private employee:string[]=[];
//     private readonly id:string;
//     constructor(n:string){ //Ye direct yese bhi likh sakte ho shortHand
//         this.name=n;
//         this.id="d1"; //only once you can initialize.
//         //or we can put empty emp here also like => this.employees=[];
//     }
//     descripe(){
//         console.log("Department",this.name);
//     }
//     addEmployees(emp:string){
//         this.employee.push(emp);
//     }
//     printEmployeeInformation(){
//         console.log('Number of emp :',this.employee.length);
//         console.log(this.employee);
//     }
// }
//Inheritance
// class Department{
//     public name:string;  
//     private employee:string[]=[];
//     private readonly id:string;
//     constructor(id:string,n:string){ 
//         this.name=n;
//         this.id=id; 
//     }
//     descripe(){
//         console.log("Department",this.name);
//     }
//     addEmployees(emp:string){
//         this.employee.push(emp);
//     }
//     printEmployeeInformation(){
//         console.log('Number of emp :',this.employee.length);
//         console.log(this.employee);
//     }
// }
// class AccountingDepartment extends Department {
//     constructor(id:string ,private reports :string[]){
//         super(id,"Accounting")
//     }
//     addrepoerts(text:string){
//         this.reports.push(text)
//     }
//     printReports(){
//         console.log(this.reports);
//     }
// }
// const accDep= new AccountingDepartment("d1",[]);
// accDep.addrepoerts("BugsReport")
// accDep.printReports()
// accDep.descripe()
//Inheritance 
//Override Property & Access Modifier
//setter and getter method
class Department {
    name;
    employee = []; //yahape private tha ham ne protected kar diya
    id;
    constructor(id, n) {
        this.name = n;
        this.id = id;
    }
    descripe() {
        console.log("Department", this.name);
    }
    addEmployees(emp) {
        this.employee.push(emp);
    }
    printEmployeeInformation() {
        console.log('Number of emp :', this.employee.length);
        console.log(this.employee);
    }
}
class AccountingDepartment extends Department {
    reports;
    constructor(id, reports) {
        super(id, "Accounting");
        this.reports = reports;
    }
    addrepoerts(text) {
        this.reports.push(text);
    }
    printReports() {
        console.log(this.reports);
    }
    addEmployees(emp) {
        if (emp === "Pranay") {
            return;
        }
        this.employee.push(emp);
    }
    get getReports() {
        if (this.reports.length > 0) {
            return this.reports;
        }
        throw new Error("Report not Found");
    }
    set setReports(value) {
        if (!value) {
            throw new Error("Please pass valid value");
        }
        this.reports.push(value);
    }
}
const accDep = new AccountingDepartment("d1", []);
accDep.addrepoerts("BugsReport");
// accDep.printReports()
// accDep.descripe()
accDep.addEmployees("Sonu");
// accDep.printEmployeeInformation()
//setter and getter
console.log("This is getter", accDep.getReports);
accDep.setReports = "You are fit Bro";
console.log("This is getter", accDep.getReports);
//static method
class Department2 {
    name;
    employee = []; //yahape private tha ham ne protected kar diya
    id;
    constructor(id, n) {
        this.name = n;
        this.id = id;
    }
    descripe() {
        console.log("Department", this.name);
    }
    addEmployees(emp) {
        this.employee.push(emp);
    }
    printEmployeeInformation() {
        console.log('Number of emp :', this.employee.length);
        console.log(this.employee);
    }
    static getSalary() {
        return { salary: 500000 };
    }
}
const salary = Department2.getSalary(); // Without Creating Object ,we canaccess by ites className.
console.log(salary);
//Abstrac Classes
class DepartMent3 {
    name;
    employee;
    id;
    constructor(id, n) {
        this.name = n;
        this.employee = [];
        this.id = id;
    }
}
class subclass extends DepartMent3 {
    reports;
    constructor(id, reports) {
        super(id, "Accounting");
        this.reports = reports;
    }
    desribe() {
        console.log("Department", this.id);
    }
    displayName() {
        console.log(this.name);
    }
}
const subClass = new subclass("D1", []);
subClass.desribe();
export {};
//# sourceMappingURL=classes.js.map