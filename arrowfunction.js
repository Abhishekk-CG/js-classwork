// // 1.
// const greet=()=>{
//     console.log("Hello students")
// };

// // 2.
// const sayHi=()=>{
//     console.log("Hi")
// };
// sayHi();

// // 3.
// const SayHi=(name)=>{
//     console.log("Hi "+name)
// };
// SayHi("Ayush")

// // 4.
// const sumFunction=(a,b,c)=>{
//     console.log(a+b+c)
// };
// sumFunction(1,2,3);

// // 5.
// const handleSum=(a,b)=>{
//     return a+b
// };
// console.log(handleSum(10,20));

// // 6.
// const greet=(name)=>{
//     return "Hi "+name
// };
// console.log(greet("Abhi"))

// // 7. implicit function
// const greet=name=>"Hi "+name;

// // 8.
// const numbers = [1, 2, 3, 4];
// numbers.forEach(num=>{
//     console.log(num);
// });
// // 9.
// const names=["abhi","saya","cinta","kamu"];
// names.forEach(name=>{
//     console.log(name);
// });

// // 10.
// const numbers = [1, 2, 3, 4];
// const square=numbers.map(nums=>nums*nums);
// console.log(square);

// // 11.
// const names=["abhi","saya","cinta","kamu"];
// const naam=names.map(nem=>nem.length>4);
// console.log(naam);

// // 12.
// const names=["abhi","saya","cinta","kamu"];
// const naam=names.filter(nem=>nem.length>4);
// console.log(naam);


// // 13.
// const numbers = [10, 15, 20, 25, 30];
// const result=numbers.filter(num=>num>=20);
// console.log(result);

// // 14.
// const numbers=[1,2,3,4];
// const total=numbers.reduce((sum,num)=>{
//     return sum+num
// }, 0);
// console.log(total);

// // 15.
// const data={
//     students:[
//         {name: "Anthony", Marks: 89},
//         {name: "Amar", Marks: 98},
//         {name: "Akbar", Marks: 90}
//     ]
// };
// const maxm=data.students.reduce((acc, curr)=>{
//     return curr.Marks > acc ? curr.Marks : acc;
// },0);
// console.log(maxm)

// // 16.
// var name = "Yashvi";
// var age = 18;

// var card = `
// <div class="student-card">
//     <h2>${name}</h2>
//     <p>Age: ${age}</p>
// </div>
// `;

// console.log(card);

// // 17.
// const greet=(name)=>{
//     console.log(`Hi ${name}!`)
// };
// greet("Abhi");

// // 18.
// const Greet=()=>{
//     console.log("Hello students!")
// };
// Greet();

// // 19.
// const addition=(a,b)=>{
//     return a+b
// };
// console.log(addition(8,9));

// // 20.
// // Implicit Function:-
// const square = a => a*a;

// // 21.
// const color=['red','green','blue'];
// color.forEach((color,index,arr)=>{
//     console.log(color,index,arr)
// });

// // 22.
// const numbers=[1,2,3,4,5];
// const squares=numbers.map(num=>num*num);
// console.log(squares);

// // 23.
// const fruits=['apple','banana','pear','guava'];
// const result=fruits.map((fruit,index)=>{
//     return fruit + "-" + index;
// });
// console.log(result)

// // 24.
// const numbers=[10,15,20,25,30];
// const result=numbers.filter(num=>num>=20);
// console.log(result);

// // 25.
// const cities = ["Ahmedabad", "Surat", "Rajkot", "Vadodara"];
// const result = cities.filter((city,index,arr)=>{
//     return index%2===0;
// });
// console.log(result);

// //  26.
// const person=['ram','shyam','radha','aadha','badha']
// const filtered=person.filter(ele=>{
//     return ele.length>=4
// });
// console.log(filtered);

// // 27.
// const person=['ram','shyam','radha','aadha','badha']
// const reducedArray=person.reduce((acc, ele, ind, arr)=>{
//     return acc + ind + " - " + ele + "\n";
// },"");
// console.log(reducedArray);