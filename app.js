 
 const fruits = ["Apple", "Banana" , "Mango"]

 const [one ,two] = fruits

 console.log(one,two );

 

  
 const cricket= ["Bat", "Ball" , "Shoes"]

 const [bat , ,shoes] = cricket

 console.log(bat,shoes);



 const number = [10,20,30,40]

const [first , ...others] =number

console.log(first);
console.log(others);

let a=5;
let b=10;

[a,b]=[b,a]
console.log( a);
console.log( b);



const names =["Ali"]

const [ali,  dosra="Ahmed" ]=names
 console.log(ali, dosra);
 
const data =["HTML", ["CSS", "JS"]];
const [html,[css, js]]=data;
console.log(html);
console.log(css);
console.log(js);

const marks = [90,80,100]
const [ik, no, teen] = marks
console.log(ik);
console.log(no);
console.log(teen);

const user = {
identity: "Hasan",
age: 23,
city: "Lahore"
};
const {identity,age}=user
console.log(identity);
console.log(age );

const student = {
  name: "Ayesha",
  class: "10th"
};
const {name:studentName, class:studentClass} =student;
console.log(studentName);
console.log(studentClass);


const employee = {

naam: "Ahmed"

};
const {naam, salary ="50000"}=employee
console.log(naam);
console.log(salary);

const person = {
name: "Ali",
address: {
city: "Karachi",
country: "Pakistan"
}
};
const{ address: {city ,country} }=person
console.log(city);
console.log(country);


const product = {

title: "Laptop",
price: 80000,
brand: "Dell"
};
const {title,price,brand}=product
console.log(title);
console.log(price);
console.log(brand);

const account = {

username: "coder123",
email: "coder@gmail.com",
password: "12345"
};
const {email}=account
console.log(email);


const company = {

workers: ["Ali", "Ahmed", "Sara"]

};


const {workers: [once,twice,thrice]} = company;
console.log(once);
console.log(twice);
console.log(thrice);

const num = [1,2,3,4,5];
const [ones,twos, ...ohters]=num

console.log(ones);
console.log(twos);
console.log(ohters);

const users = {
  nam: "Hasan",
  age: 22,
  city: "Lahore",
  country: "Pakistan"
};

const {nam, ...remaining} = users;

console.log(nam);
console.log(remaining);

function sum(...numbers) {
  let total = 0;

  for (let num of numbers) {
    total += num;
  }
  return total;
}
console.log(sum(10, 20, 30, 40));

const frontend = ["HTML", "CSS"];
const backend = ["Node", "MongoDB"];
const arr =[...frontend, ...backend]

console.log(arr);

const fruit = ["Apple","Banana","Orange"];
const copyFruit =[...fruit]
console.log(copyFruit);

const man = {
name: "Hasan"
};
const details = {
age: 22,
city: "Lahore"
};
const manDetails = {...man , ...details}
console.log(manDetails);

