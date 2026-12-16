function fetchData()
{
console.log("fetching data");
}
let intervalID=setInterval(fetchData,2000);//calling fetchdata function after each 2 sec
setTimeout(() => clearInterval(intervalID),10000);//stop the polling and clear the intercal
