"use strict" //Treat all js code as newer version.


//Write a program to enter details in a table form.(console.table)

const studentName = "Yogesh";
let studentCourse = "B.Tech.";
studentCourse = "M.Tech."
console.table([studentName, studentCourse]);


// // alert("Hello World!");       //Will not work because we're using node js not js.


//Write a program to find the data types.

let name = "Yogesh"
let age = 21
let loggedIn = true;

console.log(typeof age);


console.log(typeof null);           //Object

console.log(typeof undefined);         //Undefined



//Program for showing the value of 1 is "True".

let loggedIn1 = 1
findBoolean = Boolean(loggedIn1)         //In Javascript we can use functions as variable.
console.log(findBoolean)


//New properties.

const numb = null;            ///Null is an object
console.log(typeof numb)

const loggedIn2 = 1;            //loggedIn = 1 is changed into boolean.
ans = Boolean(loggedIn2);
console.log(ans)




//There are 7 primitive datatypes : 

// array , number, string, null, undefined ,boolean, symbol.



//There are some non-primitive datatypes: 

//function, object 







//*******************************************************************************************//









                                                   //******MEMORY******//





//There are two types of memories : Stack , Heap ....

// Stack(Primitive) ,  Heap(Non-Primitive)




//Example of Stack memory...

let youtubeName = "Dragnov"              //String (Primitive)
let anotherYoutubeName = youtubeName
anotherYoutubeName = "Yugh_Editz"       //The value of the anotherYoutubeName is changed. (In Stack we get copy values so we can't modify or change the original values, insted we do changes in the copied value.)
console.log(youtubeName)           //Dragnov
console.log(anotherYoutubeName)    //Yugh_Editz


//Example of Heap memory....

let userOne = {                         //Object (Nom-Primitive)
    email : "yugh.rana.11@gmail.com",
    student : "Yugh Singh Rana"
}
let userTwo = userOne

userTwo.email = "yogeshsinghrana2907@gmail.com"       //By changing the value of "userTwo.email" , the value of "userOne.email" is also changed. (In Heap we do changes in the original values)

console.log(userOne)     
console.log(userTwo)      //Both has similar outputs i.e. "yogeshsinghrana2907@gmail.com"





//DESCRIPTION : All programs cannot run simultaneously. If you want to run any program then you have to comment out rest of the programs except the program you want to run.