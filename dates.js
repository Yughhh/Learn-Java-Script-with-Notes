//+++++++++++++++++++++++++++++++"""""""""""""""""""Dates In JavaScript"""""""""""""""+++++++++++++++++++++++++++++


let myDate = new Date()
console.log(myDate)           //Output will not be readable

console.log(myDate.toDateString())       //It will give online date

console.log(myDate.toLocaleString())       //It will give output in ("Date" , "Time") pattern.

console.log(typeof myDate)             //Data type of the date is Object.



//To give a particular date.

// let anotherDate = new Date(2023 , 0 , 24, 5, 3)          //The index of January is "0" in JavaScript

let anotherDate = new Date("07-29-2004")        //Another Method to write date

console.log(anotherDate.toLocaleString())

//Date.now() will give time (It can be used in stop watch or any time related information in the project[in ms])
let myTimeStamp = Date.now()      //Date.now() gives time in milliseconds
console.log(myTimeStamp)


//.getTime()  - It converts the date into time(milliseconds)
console.log(anotherDate.getTime())      //get.Time() gives the output in a milliseconds

console.log(Math.floor(Date.now() / 1000))     //Milliseconds into Seconds


//.getDate()  - It is used to find the todays date.
let todayDate = new Date()
console.log(todayDate.getDate())      //Todays date