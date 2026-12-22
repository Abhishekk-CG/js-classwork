//  // 1.
// class person{
//     constructor(name,age){
//         this.name=name;
//         this.age=age;
//     };
//     introduce(){
//         console.log(`Hi there! This is ${this.name} am ${this.age} years old.`)
//     };
// };
// const p1=new person("Abhishek",21);
// console.log(p1);
// p1.introduce()

// // 2.
// class student extends person{
//     constructor(name,age,course){
//         super(name,age)
//         this.course=course;
//     }
//     introduce(){
//         console.log(`Hi there! This is ${this.name} am ${this.age} years old and doing ${this.course}.`)
//     }
// }
// const s1=new student("Rahul",20,"B.Tech");
// console.log(s1)
// s1.introduce();

// // 3.
// class payment{
//     processPayment(){
//         console.log("Payment Methods")
//     }
// };

// class upi extends payment{
//     processPayment(){
//         super.processPayment()
//         console.log("UPI")
//     }
// };

// class card extends payment{
//     processPayment(){
//         super.processPayment()
//         console.log("CARD")
//     }
// };

// class bankMethods extends payment{
//     processPayment(){
//         super.processPayment()
//         console.log("BANK")
//     }
// };

// const p1 = new payment();
// p1.processPayment();

// const p2= new upi();
// p2.processPayment();

// const p3= new card();
// p3.processPayment();

// const p4= new bankMethods();
// p4.processPayment();

// // 4.
// // single level inheritance;-
// class notifications{
//     send(){
//         console.log("Notification Processing......")
//     }
// };
// class emailNotifications extends notifications{
//     send(){
//         super.send()
//         console.log("Email Notification Processing......")
//     }
// };

// const e1= new emailNotifications();
// e1.send();

// 5.
// // Multilevel Inheritace:-
// class person{
//     info(){
//         console.log("I am a person")
//     }
// };

// class employee extends person{
//     details(){
//         console.log("I am an employee")
//     }
// };

// class manager extends employee{
//     introduction(){
//         console.log("I am The Manager")
//     }
// };
// let m1= new manager;
// m1.introduction();
// m1.details();
// m1.info();

// // 6.
// class person{
//     constructor(name,age){
//         this.name=name;
//         this.age=age;
//     }
// };

// class employee extends person{
//     constructor(name,age,employeeId,salary){
//         super(name,age);
//         this.employeeId=employeeId;
//         this.salary=salary;
//     }

// };

// class manager extends employee{
//     constructor(name,age,employeeId,salary,teamSize){
//         super(name,age,salary,employeeId);
//         this.teamSize=teamSize;
//     }
// };

// const p1=new person("Abhishek",21);
// const e1=new employee("Rahul",20,'Emp101',100000);
// const m1=new manager("Shyam",25,"Emp01",200000,7);

// console.log(p1);
// console.log(e1);
// console.log(m1);

// 7.
class shape{
    calculateArea(length,width){
        console.log(`Area: ${length*width}`)
    }
};
class circle extends shape{
    calculateArea(radius){
        console.log(`Area: ${3.14*radius**2} sq. cm`)
    }
};
class rectangle extends shape{
    calculateArea(a,b){
        console.log(`Area: ${a*b} sq. cm`)

    }
};

const c1=new circle().calculateArea(7);
const r1=new rectangle().calculateArea(8,9);
