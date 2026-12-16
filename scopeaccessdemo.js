function outerFun()
{
    let a=100;
    function innerFunction()
    {
        let b=20;
        console.log(b);
        console.log(a);
    }
    return innerFunction;
}

returnval=outerFun();
returnval();
console.log(Date.now())