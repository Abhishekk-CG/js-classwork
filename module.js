import{pi, addition as sum} from "./calc.js";
console.log(pi);
console.log(sum(8,9));

import greet from "./data.js";
console.log(greet())

import getStudent from "./student.js";
console.log(getStudent())

import mainCourse, {duration, getfees} from "./course.js";
console.log(`Maincourse: ${mainCourse()}`);
console.log(`Duration: ${duration}`);
console.log(`Fees: ${getfees()}`);