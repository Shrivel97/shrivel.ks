let x =10;
const y=20;
console.log("let/Const:",x,y) ;
//2. ARROW function
// shorter function system.
const add=(a, b) => a+b;
console.log("Arrow Add:", add(5,3));

//3.Template Literals
//Allows backtick stringswith variables
const name ="Kamali";
console.log(`Hello ${name}, welcome to ES6!`);

//4.Destructuring Assignment
//Array
//Extract values from arrays or objects 
const nums=[100,200];
const[n1,n2] =nums;
console.log("numbers are:", n1,n2);

//object
const user={id:1, username:"kamali"};
const{ id, username} =user;
console.log("Object destructure:", id, username);


//5.promise
//represents future value
const promise =new Promise (resolve => {
    setTimeout(() => resolve("Promise resolved!"),1000);
});

promise.then(msg => console.log("Promise:",msg));



//6.ASYNC/AWAIT
//cleaner syntax for promises
const fetchData = async() => {
    const data=await promise;
    console.log("Async/Await:", data);
};
fetchData();

//7.event loop
//javascript is single-threaded, but the event loop 
console.log("event loop Start");
setTimeout(() => console.log("Timeout Executed"),0);
console.log("event loop End");

//8.Closure
//A closure keeps access to a variable even after the function
function outer() { 
    let count =0;
    return function inner() {
        count++;
        return count;
    }
}
const counter =outer();
console.log("Closure:", counter());
console.log("Closure:", counter());

//9.Hoisting
//JavaScript moves declarations to the top before execution
console.log("Hoisting Example:");
console.log(a);// undefined
var a = 50;
