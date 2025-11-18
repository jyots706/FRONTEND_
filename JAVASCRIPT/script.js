
// let age=20;
// if(age>=13 && age<=19){
//     console.log("Teenager")
// }else{
//     console.log("Not Teenager")
// }
// console.log(("jyots" && null) || ( && "hello") || (undefined || 20))
//or find first true value if doesnt find then it'll print last value 
//output:20


//for loop
// for(let i=5;i>0;i--){
//     let str="";
//     for(let j=1;j<i;j++){
//         str+="*";
//     }
//     console.log(str);
// }

//Array
// let arr=[10,20,30];
// for(let i=0;i<arr.length;i++){
//     console.log(arr[i])
// }
//Short method
// for(let num of arr){
//     console.log(num)
// }
//console.log(arr)
//  console.log( (null||"nikki" ||'0')&&'Hello')
// problem 2:
// var name="Alice";
// var name="bob";
// console.log(name)

// ARROW FUNC
// const double = num => num*2;

// implicit return
// const isOdd = (num) => num % 2 !== 0;
// console.log(isOdd(2))

// Arrow func with implicit return
/*const greet=(name)=>"Hello " +name+"!!";
console.log(greet("Jyots"))

const add=(num1,num2)=>num1+num2;
console.log(add(2,4))

const isEven=(number)=>number%2===0;
console.log(isEven(2))*/

// Arrows with arrays
// const num=[1,2,3,4];
// const sqs=num.map.(num=>num*num)
// console.log(sqs)

// const name="jyots";
// const age=20;
// console.log("Hello ,name: "+name+ " and im "+age+" years old")
// console.log(`Hello , name: ${name} and im ${age} years old`) //Template literal

// EXAMPLE 1:Template literal
// const user="aman";
// const point=100;
// console.log("hey "+user+" he got "+point+" points");
// console.log(`hey ${user} he got ${point} points`)


// const person={
//     firstName:"jyots",
//     lastName:"gupta",
//     age:20,
//     introduce:function(){
//         console.log(`hi name ${this.firstName} ${this.lastname} and i am ${this.age} yrs old`);
//     },
// };
// console.log(person.firstName);
// console.log(person.lastName);
// person.introduce();
// const hisage="age";
// console.log(person[hisage]);//calling by above func
// console.log(person.lastName);
// person.introduce();


// Make a function in which u will print when u were  born
// const user={
//     date:24,
//     month:"Dec",
//     year:2006,
//     introduce:function(){
//         console.log(`hi i was born in : ${this.date} ${this.month} ${this.year}`)
//     }
// }
// user.introduce();

// second trika:
// const person = {
//     age :21,
// }
// person.birthYear=2025-person.age;
// console.log("hello i was born in " + person["birthYear"]);


// const fruits=["apple","kiwi","pears"];
// // const firstFruits=fruits[0];
// // const secondFruit=fruits[3];

// const [firstFruit,thirdFruit]=fruits;
// // Take 2nd & fifth value
// const num=[1,2,4,6];
// const [firstNum , fifthNum]=num;


// const arr=[1,2,3,4,5];
// const arr1=[5,6,8,9]
// const [first , second , ...rest]=arr ;
// console.log(first);
// console.log(rest)
// const res=[...arr , ...arr1];
// rest hota he left hand side and spread hota he right hand side




//constructor (oops)
//2 use of this keyword
// const Person=function(name,birthYear){
//     this.firstName=name;
//     this.birthYear=birthYear;
// }
// Person.prototype.calcAge=function(){
//     const currentYear=2025;;
//     console.log(currentYear-this.birthYear);
//     return currentYear-this.birthYear;
// }
// const jyots=new Person("jyots" , 2005);
// console.log()
// console.log(jyots);
// jyots.calcAge();