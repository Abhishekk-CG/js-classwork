// // 1.
// let user = null;
// try{
//     console.log(user.name);
// }catch(err){
    // console.log(`Error Name: ${err.name}`);
    // console.log(`Error message: ${err.message}`);
// }
// console.log("Hello")

// // 2.
// let studentName;
// try{
//     console.log(studentName.toupperCase());
// }catch(err){
//     console.log(`Error Name: ${err.name}`);
//     console.log(`Error message: ${err.message}`);
//     console.log(`you cant use toUpperCase() mathod in undefined.`)
// };
// console.log("Error found")

// // 3.
// function test() {
//     console.log("Start");
//     try {
//         console.log("Inside Try")
//         return "Returning from try"
//     } catch (err) {
//         console.log("Error Occured")
//     } finally{
//         console.log("Finally still runs");
//     };
//     console.log("End");
// };
// console.log(test());

// // 4.
// try{
//     console.log(studentName);
// }catch(error){
//     console.log("Caught the error");
// }finally{
//     console.log("Finslly still runs");
// };

// // 5.
// console.log("Start")
// try{
//     let a=10;
//     let b=0;
//     if(b==0){
//         throw{code: 400, msg: "Can't divide a number by 0"}
//     }
// }catch(err){
//     console.log(err.code,err.msg)
// };
// console.log("End")

// // 6.
// console.log("Start");
// try{
//     let a=10;
//     let b="20";
//     if(typeof a!="number" || typeof b!="number"){
//         throw{code:505,msg:"Can't add number and string"}
//     }
// }catch(err){
//     console.log(`Error Code: ${err.code} Error message: ${err.msg}`);
// }finally{
//     console.log("Finally Executed")
// };
// console.log("End");

// // 7.
// try{
//     console.log(username);
// }catch(err){
//     console.log(err.message);
//     throw err;
// }finally{
//     console.log("Cleanup Completed!")
// };

// 8.
try{
    let input = prompt("Enter a valid number: ");
    let num = Number(input);
    if(input === null || input.trim() === "" || isNaN(num)){
        throw new Error("Please enter a valid number");
    }
    console.log(num);
}catch(err){
    console.log(err.message);
};

// 9.
// 17.
let productCard=`
<div>
    <p>This is Created by JAVASCRIPT</p>
</div>`
document.body.innerHTML=productCard