//promises for asynch is an object
//js single threaded
const promiseOne=new Promise((resolve,reject)=>{
    console.log("Promise task 1");
});
promiseOne.then((result)=>{
    console.log(result);
}).catch(()=>{

})
if(!msg==true){
    console.log("message using promises failed");

}else{
    console.log("error.......");
}
setTimeout(()=>{
    console.log(resolve());
},2000)
//async / await
//console.log("1");
//await console.log("3");
//console.log("4");
//test();
//console.log("5")
//create promises that will print username and password using resolve
//and if username and password not found then it will call
//reject state and print ERROR.......
async function test() {
    console.log("message:2");
}
async function test(){
    console.log("message:1");
    const response= await fetch("./student.json");
    console.log(response.status);
    const stdn=await response.json();
    return stdn;
    console.log("message:3");
}
test().then((res)=>{
    console.log(res);
})