function f1()
{
    console.log("fetching data")
}
let intervalID=setInterval(f1,2000);
setTimeout(() => clearInterval(intervalID),10000)
