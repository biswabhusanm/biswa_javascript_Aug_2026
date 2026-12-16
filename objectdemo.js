let obj1={
    name:"hyundai",
    price:600000,
    start:function(){
        console.log("this is value for start")
    }
}
console.log(obj1)
console.log(obj1.name)
obj1.start()
let obj2=obj1;
console.log(obj2.name)
obj2.name="kia"
console.log(obj2.name)

function test(emp)
{
   console.log(emp);
   console.log(emp.dept)
}

let c1={
    name:"biswa",
    dept: "qa",
    desig: "sdet"
};
test(c1);