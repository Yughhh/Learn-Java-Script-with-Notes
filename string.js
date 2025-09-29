"use strict"


//.String...

const name = "Yogesh"
let age = 29

console.log(`Hello World! my name is ${name.toUpperCase()} and my age is ${age}`)      //String Interpolation...


//.charAT() , .indexOf()

const youtubeName = new String("DragnovGaming")       //Another method to write a string

console.log(youtubeName.charAt(2))          //To find the index of the character

console.log(youtubeName.indexOf('n'))          //To find the character of the given string


//.substring()

const newString = youtubeName.substring(2,5)      //To make new string from the previous string
console.log(newString);


//.slice(a,b)

const anotherString = youtubeName.slice(0,5)     //It is also used to make new string from the previous string(in slice function we can give -ve value too)
console.log(anotherString);



//.trim()

const stringEx = "    YOGESH    "
console.log(stringEx)             //Normal
console.log(stringEx.trim())          //Trim function "trim()" is used to delete the starting and ending white spaces.




//.replace(a , b)

const email = "yugh.rana.11@gmial.com"

console.log(email.replace('gmial' , 'gmail'))       //Replace function ".replace()" is used to replace any character of word from the string.
//Outout will be : yugh.rana.11@gmail.com



//Write a progam to check the given word is present in the string or not ".includes(character)"

const fullName = "Neymar Da Silva Santos Junior"

console.log(fullName.includes('Junior'))       //True     - Includes function ".includes()" is used to check that the given word is present in the string or not.

console.log(fullName.includes('Senior'))       //False



//.split(character)

const statement = "Hello my name is Yogesh Singh Rana"

console.log(statement.split(' '))     //By using split() the string is divided into multiple strings (' '-space) is the splitter in this string)