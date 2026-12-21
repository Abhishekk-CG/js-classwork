// import{pi, addition as sum} from "./calc.js";
// console.log(pi);
// console.log(sum(8,9));

// import greet from "./data.js";
// console.log(greet())

// import getStudent from "./student.js";
// console.log(getStudent())

// import mainCourse, {duration, getfees} from "./course.js";
// console.log(`Maincourse: ${mainCourse()}`);
// console.log(`Duration: ${duration}`);
// console.log(`Fees: ${getfees()}`);

// import * as tools from "./utils.js";

// tools.sayHi();
// console.log(tools.company);


class student{
    constructor(name,age,city){
        this.name=name;
        this.age=age;
        this.city=city;
    }
    introduce(){
        console.log(`Hi, I am ${this.name}, ${this.age} years old, from ${this.city}.`)
    }
};
let s1= new student("Abhishek",21,"purnea");
console.log(s1)
s1.introduce()

class book{
    constructor(title,author,price){
        this.title=title
        this.author=author
        this.price=price
    }
    applyDiscount(){
        console.log(`Old Price: ${this.price}`)
        console.log(`Discounted Price: ${(this.price*(0.9))}`)
    }
}
let book1= new book ("The life of Mahatma","Louis Fischer",1000)
let book2= new book("Why I Am An Atheist","Bhagat Singh",8990)

console.log(book1.title)
book1.applyDiscount()

console.log(book2.title)
book1.applyDiscount()

