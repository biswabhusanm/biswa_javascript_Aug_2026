function step1()
{
   return new Promise((resolve,reject)=>{
    console.log("step 1 is started");
    setTimeout(()=>{
        console.log("step1 got executed successfully");
         resolve();
    },4000)
   })
}

function step2()
{
     return new Promise((resolve,reject)=>{
    console.log("step 2 is started");
    setTimeout(()=>{
        console.log("step2 got executed successfully");
         resolve();
    },4000)
   })
}
function step3(){

     return new Promise((resolve,reject)=>{
    console.log("step 3 is started");
    setTimeout(()=>{
        console.log("step3has some issue");
         reject();
    },4000)
   })

}
function step4()
{
 return new Promise((resolve,reject)=>{
    console.log("step 4 is started");
    setTimeout(()=>{
        console.log("step4 got executed successfully");
         resolve();
    },4000)
   })
}

// step1().
// then(step2).
// then(step3).
// then(step4).
// then(()=>{
//     console.log("all steps got executed successfully")
// })
// .catch(()=>{
//     console.log("some issue in executing the steps")
// })

async () =>
{
   try{
    await step1();
    await step2();
    await step3();
    await step4();
   }
   catch(error)
   {
    console.log("some issue in execution")
   }

}

test();