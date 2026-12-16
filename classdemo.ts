

class Employee{

     protected emoloyeetype:string | undefined;
    
     constructor(name:string)
     {
        this.emoloyeetype=name;
     }

     add(a:number,b:number)
     {
        return a+b;
     }
     hello(name:string)
     {
        console.log(`hello ${this.emoloyeetype}`)
     }

}


let emp1=new Employee("futrueskillIT");
let result=emp1.add(10,20);
console.log(result);
emp1.hello("biswa");

class Manager extends Employee{
    constructor(name:string)
    {
        super(name);
        console.log(this.emoloyeetype);
    }
    greet()
    {
        console.log("welcome to biswa session")
    }
}
let manager=new Manager("Hero");
manager.greet();
manager.hello("max");