//1 Print numbers from 1 to 10 using a for loop
  
// for(i=1; i<=10; i++){
//     console.log(i);
// }


// print numbers from  10 to 1 using while loop


// for(let i = 10; i>=1; i--){

//     console.log(i);
// }

// let i = 10;
// while(i >= 1){
//     console.log(i);
//     i-- ;
// }


//Print even numbers from 1 to 20 using a for loop

// for (i=1; i<=20; i++){
//     if(i % 2 === 0){
//         console.log(i);
//     }
// }
//print odd numbers from 1 to 20 using for loop

// for (i=1; i<=20; i++){
//     if(i % 2 !== 0){
//         console.log(i);
//     }
// }


/// print the multiplication table  of 5(ex.. 5*1=5... 5*10=50)

// function multiplicationTable(num){
//     for(i=1; i<=10; i++){
//        let result = i*(num) ;
//        console.log(result);
//     }

// }



// multiplicationTable(5);


// for (let i=1; i<=10; i++ ){
//     console.log(`5 * ${i} = ${5*i}`);
// }


// function MLTable(n){
//     for( i=1; i<=10; i++){
//         let ouutput = n*i;
//         console.log(`5 * ${i} = ${ouutput}`);
//     }
// }
// MLTable(5);

////Find the  sum of numbers from  1 to 100

// let  sum = 0;
// for ( i=1; i<=100; i++){
//     sum = sum + i;

// }  
// console.log(sum);

//// Print all numbers between 1 to 50 that are divisible by 3.

// for(i=1; i<=50; i++){
//     if(i%3 === 0){
//         console.log(i);
//     }
// }



///Ask for the user for a number & print whether each number from 1 to that  number is even or odd

// let val = prompt("Enter a number:");
// for(i=1; i<=val; i++){
//     if(i%2 === 0){
//         console.log(`${i} is even`);

//     }
//     else{
//         console.log(`${i} is odd number`);
//     }
// }

///  Count how many numbers between  1 to 100 are divisible by both  3 & 5.

// for(i=1; i<=100; i++){
//     if(i%3 === 0 && i%5 === 0){
//         console.log(i);
//     }
// }


/// Stop at first Multiplay of 7...Wrritr a loop from 1 to 100 that: prints each number & stops if it finds a multiple of 7


// for (let i=1; i<=100; i++){
//     console.log(i);
//     if(i%7 === 0){
//         break;
//     }
// }

/// Write a loop  from 1 to 20 that:skips numbers divisible  by 3 :prints all others


for(i=1; i<=20; i++){
    if(i%3 === 0){
        continue;
    }
    console.log(i);
}



////print first 5  odd Numbers only... write a loop from 1 to  100 that: prints only 5 odd  numbers.. then stops the loop

let count =0;
for(i=1; i<=100; i++){
    if(i%2 !== 0){
        console.log(i);
        count++;
    }
    if( count === 5){
        break;
    }
}
