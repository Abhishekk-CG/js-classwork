// 1.
for(let i=1;i<=1000;i++){
    console.log(i);
};
console.log("Imp Task");
// 2.
console.log("Program started");
setTimeout(()=>{
    console.log("Task Completed");
},5000);
console.log("Program Ended")

// 3.
console.log("Program started");
let start = Date.now();
while (Date.now() - start < 3000) {
}
console.log("Program ended");

// 4.
console.log("Program Started");
setTimeout(()=>{
    console.log("Task Completed");
})