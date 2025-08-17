console.log("string")
// About JS
// 1. All the interactivity and function are done by js
// 2.  JS is developed for execution within web browser
// 3. JS code is executed by js engine, every browser has its own js engine
// 4. Crome -> V8, Firefox -> Spider Monkey, Microsoft -> Chakra, Safary -> Javascript code
// 5. Node js -> It is a Js runtime environment to run JS code outside the web browsers, written code on c++
// 6. Why script tag is in the bottom -> As the js code take lot of time that's why the structure will show first 
// 7. typeof(x) -> "abc" - string, 123 - number, 1.5 - number, true - boolean,  - undefined, null - object
// 8.  JS is a dynamic language let a = "abc", a = 5 (possible)
// 9. Objects - > 
// 10. Value type (Premitive type string, number, null, undefined)
// 11. Reference type  (Objects, Functions, Arrays)
// 12. Arrays and functions  are Objects 
// 13. Hoisting -> This is a technique that how to able to access the variables and functions before actually initializing them and putting value them
//      How JS code is executed - Execution Context (EC) -> this is an environment that consecuting variables, function, 
//      for each function there will be created an execution context and that will add on the call stack and the main execution context is called Global Execution Context(GEC)
//      1. for EC there are two phrases one is Memory -> this is the phrase where the memory is allocated for the variables and the functions for all
//      2. and the next phrase is Code -> where the code is executing line by line because of Js is a synchronous, called thread of execution
// Window and this -> 
// for var type can access EC or it will work with global version
// for if let, and const variables value are printed then first of all declare and initialize this then only can access and it return reference error
// let and const -> block scope
// var - function scope
// Lexical Scope - if a value of a variable is not available in the function scope then it will check on global scope if it found then print the vale
// But if the variable is declared in the function scope then it will access into its function itself otherwise it will show reference error
// Higher Order Function -> it is a function which can pass a function as an arguments and return a function
// Function + Lexical Scope = Closure
// Callback - It is a function that is passed as an argument in another function to be called after some operation it will worked
// Event Queue and Event Loop in your JS environment whenever you register into a callback the operation is put into the event queue, 
// Now the Event Loop is keep checking that the task is finished and as soon as the task is finished it is going to take it from this Queue and put it to the call stack to your scope than it is called
// SetTimeOut function is not before the time which I given it will take at least the time and can take more time than it, the data is on the queue it is ready to process by the event loop which would pic up the data and access the data or callback
// PPromishes - It is defines the state of any operations like a operation is fulfilled, pending, fail, Another line it is just like an object which can defines this
// 3 states of Promishes - Pending, Fulfilled, Rejected



// let courses = {
//     title: "CSE",
//     description: "BE",
//     time: 4
// }
// console.log(courses)
// console.log(typeof(courses))
// console.log(courses.title)   // to know the title of the courses
// console.log(courses['description'])  // to show the data for description of courses

// Value type (Premitive type string, number, null, undefined) -----------------
// let x = "hello"
// let y = x
// x = "world"
// console.log("x-> ",x)    // updated the value 
// console.log("y-> ", y)   // copy by value type

// Reference type  (Objects, Functions, Arrays) ---------------
// let p = {name: "Hello"}
// let q = p;
// p.name = "World"
// console.log(p)  
// console.log(q)  // copy by reference type

// Arrays  are Objects  --------------------
// let arr = [1,2,3,4,5]
// console.log(arr)
// console.log(arr[0])
// console.log(typeof(arr)) // object

// Functions are objects ----------------
// fun1("Frontend")
// console.log(a)
// function fun1(title){
//     console.log("The name of the title is: ", title)
// }
// var a = 20
// console.log(a)
// fun1("BEE")

// window and this ----------------
// var a = 20;
// console.log(a)
// console.log(this.a)
// console.log(window.a) 

// Higher Order Function ------------------
// function sum(a, b){
//     return a+b
// }
// function sub(a, b){
//     return a-b
// }
// function diff(operation, a, b){
//     return operation(a, b)
// }
// console.log(diff(sum, 10, 20))
// console.log(diff(sub, 5, 3))

// Arrow Function -----------------
// let sum = (a, b)=>{
//     return a+b
// }
// let res = sum(10, 50)
// console.log(res)

// Nested Function --------Function + Lexical Scope = Closure------- 
// 1.
// function outer(){
//     function inner(){
//         console.log("This is an inner function")
//     }
//     return inner
// }
// let nestedFUnction = outer();
// console.log(nestedFUnction)
// nestedFUnction()

// 2.
// var a = 20
// function scopeVar(){
//     a = 100
//     function inner2(){
//         console.log(a)
//     }
//     return inner2;
// }
// let returnInner = scopeVar()
// a = 50
// console.log(returnInner)
// returnInner()

// 3.
// function counter(){
//     var count = 0
//     function Increment(){
//         count++;
//         console.log(count)
//     }
//     return Increment
// }
// let counterInc = counter()
// counterInc()
// counterInc()
// counterInc()


// Callback -------------------
// function fetchData(callback){
//     setTimeout(()=>{
//         let data = "Fetched data"
//         callback(data, null)
//     }, 2000)
// }
// function handleData(data, error){
//     if(error){
//         console.error(error)
//     }else{
//         console.log(data)
//     }
// }
// console.log("start")
// fetchData(handleData)

// Nested Callback -------Callback hell, Pyramid of Doom----------
// asyncOp1(arg1, (res1)=>{
//     asyncOp2(arg2, (res2)=>{
//         asyncOp3(arg3, (res3)=>{
//             asyncOp4(arg4, (res4)=>{

//             })
//         })
//     })
// })



function getData(){
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            resolve("data resolved")
        }, 2000)
    })
}
getData()
.then(result=>{
    console.log(result)
}).catch(error=>{
    console.error(error);
})