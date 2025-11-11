//Types=Number,string,boolean

function add(num1:number,num2:number,printResult:boolean,someText:string){
    if(printResult){
        console.log(`${someText} ${num1+num2}`)
    }else{
        return num1+num2;
    }
    
}
const n1=20;
const n2=10;
const printResult=true;
const someText="The Calculation Is :";

add(n1,n2,printResult,someText);

