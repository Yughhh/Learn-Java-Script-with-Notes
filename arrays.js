//+++++++++++++++++++++++++++++++++++++++++++++++""""""ARRAY"""""++++++++++++++++++++++++++++++++++++++++++++++++//


//There are two methods to construnct an array:
const arr = ["Lamine","Rephiniha","Rashford"]       //First Method
const arr1 = new Array(1,2,3,4,5,6,7,8)          //Second Method
console.log(arr[0])
console.log(arr1[5])      //Finding the element by using their index.


// //Array Methods:


// //.push(element)
arr1.push(9)               //It is used to add the element at the last of the array.
console.log(arr1)

//.pop()
arr1.pop()                 //It is used to delete the last element present in the array.
console.log(arr1)

//.unshift()
arr1.unshift(0)            //It is used to add an element at the begining of the array.
console.log(arr1)

//.shift()
arr1.shift()               //It is used to delete the first element present in the array.
console.log(arr1.shift())

//.join()
const newArr = arr1.join()     //This method is used to join an array to an empty variable(After joining two array it become a string)
console.log(arr1)              //This before joining
console.log(newArr)            //After joining two arrays it'll become a string
console.log(typeof newArr)     //It is a string




//.slice(a,b) , .splice(a,b)

//.slice(a,b)
const newArr1 = arr1.slice(2,7)      //In slice last element of the given index range is not added
console.log(newArr1 + "      -Sliced")
console.log(`(A) ${arr1}     -Full array`)

//.splice(a,b)
const newArr2 = arr1.splice(2,7)       //In splice last element of the given index range is also added
console.log(newArr2 + "    -Spliced")
console.log(`(B) ${arr1}      -Full array`)    //In splice method the spliced elements of an array are taken out of the parent array)





//Methods to add two different arrays


const marvelHeros = ["Thor", "Ironman", "Spiderman","Captain America"]
const dcHeros = ["Flash","Batman","Superman", "X-Man"]

//.concat()   -It is used to concatinate(add) two different arrays
const allHeros = marvelHeros.concat(dcHeros)   
console.log(allHeros);


//Spread method    -It is also used to add two different arrays (Modern and easy method)
const allHeros1 = [...marvelHeros , ...dcHeros]       //Just add number of dots at the starting of the array name
console.log(allHeros1)




//.flat(a)    - It is used to simplify the complex arrays.

const complexArr = [1 ,2 ,3 ,[2, 3, 4, 5, [3, 4, 5]]]
const simpleArr = complexArr.flat(Infinity)        //The alternative of the Infinity is 3(according to this array)
console.log(simpleArr)



//.isArray  - It is used to check the given data is an array or not
console.log(Array.isArray("Yogesh"))    


//.from   - It will convert the data into an array from any datatype
console.log(Array.from("Yogesh"))

//Interesting case
console.log(Array.from({name : "Yogesh"}))     //Output : [] (Any empty array)


//.of(a,b,c)   - It is used to convert multiple data from any data type to an array
const score1 = 100
const score2 = 200
const score3 = 300
const score4 = 400
console.log(Array.of(score1,score2,score3,score4))

