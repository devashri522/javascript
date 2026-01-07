/// Convert this code into arrow finction 
/// syntax () =>{}
//function multiplay (a,b){return a*b;}

// let multiplay = (a,b) =>{
//     return a*b;
// };
// console.log(multiplay(5,6));

/// Predit the output
// function sayHi(name = "Guest"){console.log("Hii", name);}sayHi();
// output is Hii Guest


/// Use rest parameter to accept  any number of scores & return the total


// function getScore(...score){
//     let total = 0;
//     score.forEach(function(val){
//         total = total + val;

//     });
//     return total;
// }
// console.log(getScore(10,10,10,10,10));


///Fix the function early return 
// function checkAge(age){
//     if(age < 18){
//         console.log("Access denied - You are too young!");
//     }else{
//     console.log("Access granted - You are old enough!");
//     }
//    
// }


// function checkAge(age){
//     if(age < 18) return "Access denied - You are too young!";
//     return "Access granted - You are old enough!";
// }
// console.log(checkAge(20));


/// predict output

// function f(){
//     return;
// }
// console.log(f());

//output is undefined



//what does it mean when  we say "functions are first class citizens"?
// It means that functions in JavaScript are treated as first-class citizens, which implies that they can be assigned to variables, passed as arguments to other functions, and returned from other functions. This allows for higher-order functions and functional programming techniques.


//Can you assign a function to a veriable & then call it? show how.


// let deva = function(sirname){
//     return `my sirname is  ${sirname}`;
// }
// console.log(deva("patil"));

// let a = function(num){
// console.log(num);
// }
// a();



//pass a function into another function & execute it inside
// higher order function aahe for my info
// function abcd(val){
//     val();
// }
// abcd(function(){
//     console.log("hiii");
// });


/// Convert the above function into a pure function 
// let total = 0;
//function addToTotal(num){total += num;}

// let total = 0;
// function addTOTotal(num){
//     let newtoatl = total;
//     newtoatl += num;
//     return newtoatl;
// }
// console.log(addTOTotal(2));


///What is a closure? when is it created?
// A closure is a feature in JavaScript where an inner function has access to the outer (enclosing) function's variables and parameters, even after the outer function has returned. A closure is created when a function is defined inside another function, allowing the inner function to "close over" the variables of the outer function.

// function deva(){
//     let val = 0;
   
//     return function(){
//          val++;
//         // console.log(val);
//     };
// }
// const namer = deva();
// namer();
// namer();



// function outer(){
//     let count = 0;
//     return  function (){
//         count++;
//         console.log(count);
//     };
// }
// const counter = outer();
// counter();
// counter();


///Convert this normal function into IIFE
// function init (){ console.log("initialized");}
// (function init(){
//     console.log("initializaed");
// })();

///What is the use of IIFE? name one real world use case.(only for my undestanding)

// let shery = (function(){
//     let score = 0;
//     return {
//         getScore: function(){
//             console.log(score);
//             return score;
//         },
//         setScore: function(val){
//             score = val;
//         },
//     };
// })();
// shery.setScore(10);


/// Write a BMI Calculator

function bmi(weight, height){
    return weight / (height * height);
}
 console.log(bmi(69, 1.7).toFixed(2));


 /// Create a reusable  discount calculator(HOF)
//1st example
function discountCalculator(discount){
    return function(price){
        return price - price*(discount/100);
    };

}
let ten = discountCalculator(10);
console.log(ten(100));

let twenty = discountCalculator(20);
console.log(twenty(1200));
/// 2nd example

function counter(){
    let count = 0;
    return function(){
        count++;
        return count;
    };

}
let c = counter();

console.log(c());
console.log(c());
console.log(c());
console.log(c());   
let d = counter();
console.log(d());
console.log(c());   


///Create a pure function  to transform  a value

function double(val){
    return val * 2;
}
console.log(double(5));