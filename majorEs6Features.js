// // 1.
// let arr=["Mahir",19,"CSE"];
// let [nam,age,branch]=arr;
// console.log(nam);
// console.log(age);
// console.log(branch)

// // 2.
// let marks=[10,20,30,40,50];
// let [first,,third] = marks;
// console.log(first);
// console.log(third);

// // 3.
// let arr=["Krishna"];
// let [name,age=18]=arr;
// console.log(name);
// console.log(age);

// // 4.
// let a=10;
// let b=20;
// [a,b]=[b,a];
// console.log(a);
// console.log(b);

// // 5.
// let students=["Abhishek","ansu","vikram","junglee","uraon"];
// let [first,second, ...others]=students;
// console.log(others);

// // 7.
// let student={
//     name: "Abhishek",
//     age: 18,
//     branch: "CSE"
// };
// let {name,age,branch}=student;
// console.log(name,age,branch);

// // 8.
// let car={
//     brand: "Tesla",
//     model: "Roadster",
//     year: 2026
// };
// let {brand,model,year}=car;
// console.log(brand,model);
// console.log(`Year: ${year}`)

// // 9.
// let {brand: brandName, model: brandModel, year: LaunchYear}=car;
// console.log(brandName)

// // 9.
// let student={nam: "Yashashvi"};
// let {nam, branch="CSE"}=student;
// console.log(`Name: ${nam} Branch: ${branch}`);

// // 10.
// a=[1,2,3]
// b=[...a]
// console.log(b)

// // 11.
// a=[1,2,3]
// c=[4,5,6]
// b=[...a,...c]
// console.log(b)

// // 12.
// a=[1,2,3]
// b=[0,...a,4,5,6]
// console.log(b)

// // 13.
// a="Krishna";
// b=[...a]
// console.log(b)

// // 14.
// let student={name: "Abhishek", age: 18};
// let newStudent={...student};
// newStudent.name="Abhijeet"
// console.log(newStudent);
// console.log(student);

// // 15.
// let student={name: "Abhishek", age: 18};
// let moreData={city: "Gandhinagar", pin: 382721};
// let newStudent={...student, ...moreData};
// console.log(newStudent);

// // 16.
// let student={name: "Abhishek", age: 18};
// let moreData={city: "Gandhinagar", pin: 382721};
// let newStudent={...student, ...moreData, age: 20, branch: "CSE"};
// console.log(newStudent);

// // 17.
// function sum(a,b,c){
//     return a+b+c
// };
// let nums=[10,20,30];
// console.log(sum(...nums));
// console.log(sum(...[10,20,30]));

// // 18.
// console.log(Math.max(...[100,99,89,98]))

// // 19.
// let student={
//     name: "Krishna",
//     age: 18,
//     branch: "CSE",
//     city: "Ahmedabad"
// };
// let {name, ...rest }=student;
// console.log(name);
// console.log(rest);

// // 20.
// function sum(...nums){
//     let sum=0;
//     for(let num of nums){
//         sum += num
//     };
//     return sum
// };
// console.log(sum(10,20,30));

// const name="arjun";
// const age=19;
// const student={
//     name: name,
//     age: age
// };

// const student1={
//     name,age
// };
// console.log(student);
// console.log(student1);

// const student={
//     greet: function(){
//         console.log(`Hello chap! Wassupp`)
//     }
// };
// console.log(student)

// const student={
//     greet(){
//         console.log("Hello");
//     }
// }


// const index=1
// const key="score";
// function getkey(){
//     return "Status"
// }
// const student={
//     [key]: 95,
//     key: 18,
//     ["item"+index]: "Laptop",
//     [getkey()]: "Delivered"

// };
// console.log(student);

// Combining All The Features:- 
const name = "Arjun";
const age = 19;
const subject = "Maths";

const student = {
    name,
    age,
    [subject]: 90,
    greet(){
        return (`Hi, I am ${this.name}`);
    }
    
};
console.log(student);
console.log(student.greet());


// Practical use:- 
// 1. Returning object from function:- 
function getmarks(){
    const math = 90;
    const physics = 88;
    const chemistry = 92;
    return {math, physics, chemistry};
};
console.log(getmarks());

// 2. Dynamic form fields:-
const fieldName = "email";
const formData={
    [fieldName]: "abhishekk.cg@gmail.com",
    submit: "Form submitted Successfully!",
    timestamp: Date.now()
};
console.log(formData)