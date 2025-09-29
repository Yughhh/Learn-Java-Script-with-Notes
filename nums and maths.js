//**************Numbers and maths************ */

const score = 40000         //Normal (It is not confirm that the value is number.)
console.log(score)

const numb = new Number(40000)        //It is confirm that the value is number.
console.log(numb)


//.toString()
console.log(score.toString().indexOf(0))       //It will convert the number into a string



//.tofix()  - To convert value in decimals, the number inside the parenthesis denotes how many digits of numbers you want after the point.
console.log(score.toFixed(2))



//.toPrecision(a)  - It roundoffs the decimal numbers.(Ex: 9.9999 = 10 [if (a) is 2])  {"a" describes how many digit roundoff number you want}
const otherNum = 40000.9993
console.log(otherNum.toPrecision(5))     //Outout : 40001



//.toLocaleString()   - It converts the number into a US standards. (Ex: 100000 = 1,00,000)
console.log(score.toLocaleString())         //Output : 40,000
console.log(score.toLocaleString('en-IN'))  //It converts the number into an Indian standards/ (Output : 40,000)







//++++++++++++++++++++++++++++++++++++++++++++ """"""MATHS"""""""++++++++++++++++++++++++++++++++++++++++++++++++++






//Maths properties functions


//.abs()   - It converts the -ve value into a +ve value.
console.log(Math.abs(-4))    //Output : 4


//.round()    - It is used to roundoff the numerical values.
console.log(Math.round(4.8))    //Output: 5


//.ceil()    - It roundoffs the numerical value but it gives the greatest possible roundoff value.
console.log(Math.ceil(8.1))     //Output : 9


//.floor()    - It is the opposite of the .ceil() is gives the lowest possible roundoff value.
console.log(Math.floor(9.9))       //Output : 9





//.random()  -  To get random values (It gives the values in between 0 to 1)
console.log(Math.random())

console.log(Math.random()*10)      //To get the values in between 0 to 10 (It also gives the 0 as a value)

console.log((Math.random()*10) +1)     //It will not give 0 as the value (It gives the values in b/w 1 to 10.9)



///++++++++++++++++++++++++++++++++++""""""""""""FORMULA"""""""""""""++++++++++++++++++++++++++++++++++++++++///

console.log(Math.floor(Math.random()*10) +1)       //It will give the minimun possible roundoff value {.floor()}





//Write a program to get the random value in between the given range of numbers.

const min = 1
const max = 6

console.log(Math.floor(Math.random() * 6) + min)   //This formula can be used in a ludo game.