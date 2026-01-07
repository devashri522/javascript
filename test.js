//1 Print numbers from 1 to 10 using a for loop

// for(i=1; i<=10; i++){
//     console.log(i);
// }


// print numbers from  10 to 1 using while loop

// let i=10;
// while(i>=1){
//       console.log(i);
//     i--;
 
// }


// print numbers from  10 to 1 using for loop
// for(i=10; i>=1; i--){
//     console.log(i);
// }


//Print even numbers from 1 to 20 using a for loop

// for(i=1; i<=20; i++){
//     if(i%2 == 0){
//         console.log(i);
//     }
// }
//print odd numbers from 1 to 20 using for loop

// for(i=1; i<=20; i++){
//     if (i%2 !== 0){
//         console.log(i);
//     }
   
// }


/// print the multiplication table  of 5(ex.. 5*1=5... 5*10=50)
// for(i=1; i<=10; i++){
    
// let ans = 5*i;
// console.log(`${5} * ${i} = ${ans} `);

// }

/// print the multiplication table  ofusing function(ex.. 5*1=5... 5*10=50)

// function multiplicationTable(num){
//     for(i=1; i<=10; i++){
//        let ans = num*i;
//        console.log(`${num} * ${i} = ${ans}`);
//     }

// }
// multiplicationTable(5);
// multiplicationTable(10);

////Find the  sum of numbers from  1 to 100
// let sum = 0;
// for(i=1; i<=100; i++){
//     sum += i;
// }
// console.log(sum);



//// Print all numbers between 1 to 50 that are divisible by 3.

// for(i=1; i<=50; i++){
//     if(i % 3 === 0){
//         console.log(i);
//     }
// }
///Ask for the user for a number & print whether each number from 1 to that  number is even or odd

// let val = prompt('Enter a number');
// for(i=1; i<=val; i++){
//     if(i % 2 === 0){
//         console.log(`${i} is a even number`);
    
//     }
//     else{
//         console.log(`${i} is a odd number`)
//     }

// }


/// Print & Count how many numbers between 1 to 100 are divisible by both 3 & 5.

// let count = 0;
// for(i=1; i<=100; i++){
//     if(i % 3 === 0 && i % 5 === 0){
//         console.log(i);
//         count++;
//     }
// }
// console.log(`count between 1 to 100 are divisible by both 3 & 5 is ${count} `);



/// Stop at first Multiplay of 7...Wrritr a loop from 1 to 100 that: prints each number & stops if it finds a multiple of 7

// for(i=1; i<=100; i++){
//     console.log(i);
//     if(i % 7 === 0){
//         break;
//     }
// }

/// Write a loop  from 1 to 20 that:skips numbers divisible  by 3 :prints all others

// for(i=1; i<=20; i++){
    
//     if(i % 3 === 0){
//         continue;
//     }
//     console.log(i);
// }

////print first 5  odd Numbers only... write a loop from 1 to  100 that: prints only 5 odd  numbers.. then stops the loop

// count = 0;
// for(i=1; i<=100; i++){
//  if(i % 2 !== 0){
//     console.log(i)
//     count++;
//  }
//     if( count === 5){
//         break;
//     }
//  }


//Write a JS program that takes a number (ex: let num = 17;) and prints "Even" or "Odd" using if-else.
//  let num = 17;

//     if(num % 2 === 0) {
//         console.log(`${num} is even number`)
//     }
//     else{
//         console.log(`${num} is odd number`)
//     }



 //Given three numbers: Write a program (using if-else) to print which number is the largest.
// let a = 12;
// let b = 7;
// let c = 20;
// if(a>=b && a>=c){
//     console.log(`The largest number is ${a} `);
// }
// else if(b>=a && b>=c){
//     console.log(`The largest`)
// }



//EXTRACT ONLY THE MIDDLE 3 ELEMENTS FROM THIS ARAY


// use .map( )to square exch number
let arr = [1,2,3,4,5];
let squared = arr.map(function(val){
    return val * val;
});
console.log(squared);

//use.filter( ) to get only even numbers
// let evenNumbers = arr.filter(function(val){
//     return val % 2 === 0;
// });
// console.log(evenNumbers);

///use.reduce( ) to get the sum of all numbers
let sum = arr.reduce(function(accumulator, val){
    return accumulator + val;
}, 0);      
console.log(sum);

// function rps(Riya, Deva){
//copy this object using spresd operator
  
const original = {a:1, b:2, c:3};
const copy = {...original};
console.log(copy);