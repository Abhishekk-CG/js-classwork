// // 1.
// function book(title,author){
//     this.title=title;
//     this.author=author;
// };
// const book1=new book("The life of mahatma","Louis Fischer")
// const book2=new book("Brida","Unknown")
// console.log(book1)
// console.log(book2)
// // 2.
// const student=new Object();
// student.name="Rahul"
// student.age=18
// student.course="B.Tech"
// console.log(student)
// // 3.
// const book2 = {
//     Name: "The life of mahatma",
//     Author: "Louis Fischer",
// };
// console.log(book2)
// function book(Name,Author){
//     this.Name=Name
//     this.Author=Author
// };
// const book1=new book("The life of mahatma","Louis Fischer");
// console.log(book1)
// // 4.
// const person = {
// };
// person.name="Rahul";
// person.age=18;
// person.city="Gandhinagar";
// console.log(person)

// // 5.
// const product = {
//     name: "Samsung s26 ultra",
//     colour: [
//         "Black",
//         "Blue",
//         "Red"
//     ],
//     manufactured: {
//         name: "Samsung Electronics",
//         country: "South korea"
//     },
//     getdetails: function(){
//         return "This is a "+this.name+" product, manufactured by "+this.manufactured.name+"."
//     }
// };
// console.log(product.getdetails())
// // 6.
// const course={
//     title: "Javascript",
//     duration: "2 Hrs",
//     topics: ["Basics","Functions","Scope","Arrays"],
//     instructor: {
//         name: "Vikram",
//         experience: "12yrs"
//     },
//     getinfo: function(){
//         return this.title+" by "+this.instructor.name + " sir."
//     }
// };
// console.log(course.getinfo())
// // 7.
// const product={
//     name: "Macbook air m1 2020",
//     "manufacturer name": "Apple pvt. ltd.",
//     getDetais:function(){
//         return this.name+ " is manufactured by "+this["manufacturer name"]
//     }
// };
// console.log(product.getDetais())
// // 8.
// const person={
//     firstName: "Abhishek",
//     lastName: "Thakur",
//     age: 18,
//     getFullName: function(){
//         return "Full Name = "+this.firstName+" "+this.lastName
//     },
//     isAdult: function(){
//         if(this.age>=18){
//             return "True"
//         }else{
//             return "False"
//         };
//     }
// };
// console.log(person.getFullName())
// console.log(person.isAdult())
// // 9.
// const student={
//     name: "Rahul",
//     age: 18,
//     class: 12,
//     school: "SU"
// };
// for(let key in student){
//     console.log(key+": ",student[key])
// };
// // 10.
// const product={
//     name: "Iphone _ pro",
//     brand: "Apple"
// };
// let count=0;
// for (let key in product){
//     count++;
// };
// console.log(count)
// // 11.
// const company={
//     address:{
//         city: "Ahmedabad",
//         pincode: 373821
//     },
//     employees:["Abhishek","Abhinav","Abhinash"]
// };
// console.log(`${company.address.city} is the address of the employee ${company.employees[0]}.`)
// // 12.
// const games=[
//     {name:"GTA 6",genre:"Action",rating:"9.2"},
//     {name:"GTA 5",genre:"Action",rating:"9.5"},
//     {name:"GTA 4",genre:"Action",rating:"9.1"}
// ];
// for(let i=0; i<=games.length-1; i++){
//     console.log("Name of the game: ",games[i].name)
//     console.log("Genre of the game: ",games[i].genre)
//     console.log("Rating of the game: ",games[i].rating)
// };

// // 13.
// const products=[
//     {productName: "Mobile", price:100000},
//     {productName: "laptop", price:500000},
//     {productName: "Tablet", price:30000},
//     {productName: "Andriof", price:30000}
// ];
// for(let i=0; i<=products.length-1; i++){
//     console.log(`Product Name: ${products[i].productName}`)
//     console.log(`Price: ${products[i].price}`)
// };
// // 14.
// const students = [
//     {name: "Neha", marks: 85},
//     {name: "Raj", marks: 90},
//     {name: "Amit", marks: 92}
// ];
// let highestMarks=0;
// let topper="";
// for(let i=0;i<students.length;i++){
//     if(students[i].marks > highestMarks){
//         highestMarks=students[i].marks
//         topper=students[i].name
//     };
// };
// console.log(`${topper} is the Topper and has secured ${highestMarks} marks.`)
// // 15.
// const book={
//     name: "The life of Mahatma",
//     writer: "Louis Fischer"
// };
// console.log(book)
// const books=["A gift to Monotheism","The life of Mahatma","Why i am an Athiest"]
// console.log(books)
// // 16.
// const company={
//     address:{
//         city: "Ahmedabad",
//         pincode: 373821
//     },
//     employees:["Abhishek","Abhinav","Abhinash"]
// };
// for(let key in company.address){
//     console.log(`${key}: ${company.address[key]}`);
// };
// // 17.
// var profile={
//     name:"chirag",
//     age:18,
//     marks:90
// };
// var displayData=profile;
// displayData.marks=95;
// console.log(profile.marks)
// console.log(displayData.marks)

// // 18.
// var s1={
//     name:"harsh",
//     marks:99
// };
// var s2={};
// s2.name=s1.name;
// s2.marks=s1.marks;
// s2.marks=95
// console.log(s1)
// console.log(s2)

// 19.
// var s1={name: "chirag",marks:82};
// var s2=Object.assign({},s1);
// s2.marks=95;
// console.log(s1.marks);

// // 20.
// var s3={...s1};
// s3.name="Kabir";
// console.log(s1.name)

// // 20.
// let arr1=["lavya","mayank","darshit"];
// let arr2=arr1.slice();
// arr2.push(40);
// console.log(arr1);

// // 21.
// var arr3=[...arr1];
// arr3[0]=99;
// console.log(arr1);
// console.log(arr2);
// console.log(arr3);

// // 22.
// // to convert the javascript object to the json format.
// var student={name: "sneha", marks:89};
// var jsonStr=JSON.stringify(student);
// console.log(jsonStr); 

// // to convert it back to the javascript object.
// var obj=JSON.parse(jsonStr);
// console.log(obj);

// //  ======================================================================================== //
// // deep copy  and  shallow copy  

// let original={
//     name:"Priya",
//     address:{
//         city:"Surat"
//     }
// };
// console.log(original.address.city);
// // shallow copy
// let shallow=Object.assign({},original);
// shallow.address.city="Ahmedabad";
// console.log(shallow.address.city);
// // deep copy
// var deep=JSON.parse(JSON.stringify(original));
// deep.address.city="Rajkot";
// console.log(original.address.city);
// console.log(deep.address.city);

// // 1.
// const orders=[
//     {
//         orderId: 1,
//         products: [
//             {name: "Laptop",price: 50000, quantity: 1},
//             {name: "Mouse", price: 500, quantity:2}
//         ]
//     },
//     {
//         orderId: 2,
//         products: [
//             {name: "Mobile",price: 20000, quantity: 2},
//             {name: "Headphone", price: 2000, quantity:1}
//         ]
//     },
// ];
// let total=0
// for(let i=0; i<orders.length; i++){
//     for(let j=0; j<orders[i].products.length; j++){
//         cost=orders[i].products[j].price*orders[i].products[j].quantity
//         total+=cost
//     };
// };
// console.log(total);

// // 2.
// const sales = [

// { category: "Electronics", amount: 5000 },

// { category: "Fashion", amount: 2000},

// { category: "Electronics", amount: 3000 },

// {category: "Fashion", amount: 4000 },

// { category: "Food", amount: 1000 }

// ];
// let obj={};
// for(let i=0; i<sales.length; i++){
//     const category=sales[i].category;
//     const amount=sales[i].amount;
//     if(category in obj){
//         obj[category]+= amount
//     }else{
//         obj[category] = amount
//     };
// };
// console.log(obj);

// // 3.
// const employees = [
//     {name: "Amit", department:"IT"},
//     {name: "Rahul", department:"HR"},
//     {name: "Priya", department:"IT"},
//     {name: "Neha", department:"Sales"},
//     {name: "Raj", department:"HR"},
//     {name: "Karan", department:"IT"},
// ];
// let obje={};
// for(let employee of employees){
//     const name=employee.name
//     const department=employee.department
//     if(department in obje){
//         obje[department].push(name)
//     }else{
//         obje[department]=[name]
//     };
// };
// console.log(obje);