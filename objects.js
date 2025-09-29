//++++++++++++++++++++++++++++++++++++++++++""""""""""OBJECTS""""""""""++++++++++++++++++++++++++++++++++++++++++++


//-------------------------------------------------OBJECT LITERALS-------------------------------------------

// const sym = Symbol()     //Storing symbol in the variable "sym"
// const user = {                  //Object user
//     name : "Yogesh",
//     class : "B.Tech",
//     branch : "CSE",
//     email : "yugh.rana.11@gmail.com",
//     [sym] : "okiii",           //Adding the symbol in the object
// }


// //There are two types to call object

// //First Type
// console.log(user.name)

// //Second Type   (More True or Better)
// console.log(user["name"])
// console.log(user[sym])        //Calling symbol


// //How to edit the object
// user.name = "Yugh"
// console.log(user)

// //Object.freeze(object-name)   - It is used to save the object(after freezing the object the object cannot be changed)
// Object.freeze(user)
// user.name = "Anshu"
// console.log(user)     //After freezing new updates can not be implemented


// //.greeting     - This method is used to display a welcome and greeting message.
// user.greeting = function() {
//     console.log(`Hello ${this.name}! Nice to meet you.`)
// }
// console.log(user.greeting())





//DISCRIPTION : To run all the programs in this file firstly you need to comment out the freeze method ".freeze()" i.e. in the 31th line.





//----------------------------------------------------SINGLETON----------------------------------------------------



// const newUser = {}        //Creating Object
// newUser.id = "1234"
// newUser.name = "Shishir"
// newUser.isLoggedIn = true

// // console.log(newUser)

// const anotherUser = {
//     email : "yugh.rana.11@gmail.com",
//     userFullName : {
//         firstName : "Yugh",
//         middleName : "Singh",
//         lastName : "Rana",
//     }
// }
// console.log(anotherUser.userFullName.firstName)


// //Object.assign(obj1 , obj2)     - This method is used to combine two different objects.
// const obj1 = {
//     a : 1,
//     b : 2,
//     c : 3,
// }
// const obj2 = {
//     d : 4,
//     e : 5,
//     f : 6,
// }
// const obj3 = Object.assign({} , obj1 , obj2)   //Object keyword is used to confirm that the output should be in object datatype, {} is used because it is good to use there to get the perfect output.
// console.log(obj3);


// const user = [
//     {
//         id : 1,
//         name : "Yogesh",
//     },
//     {
//         id : 2,
//         name : "Shishir",
//     },
//     {
//         id : 3,
//         name : "Aditya",
//     }
// ]
// console.log(user[2]);

// console.log(Object.keys(newUser))    //Keys of newUser(Object)...           Output : ['id','name','isLoggedIn']

// console.log(Object.values(newUser))     //Keys of newUser(Object)....

// console.log(Object.entries(newUser))    //All the objects will be given as arrays....(Multiple arrays inside an array)....      ----------->>>>>>>>>>>>>  [ [ ] , [ ] , [ ] , [ ] ]

// //.hasOwnProperty : It is used to find that the property is present in the array or not. (O/p: True or False)
// console.log(newUser.hasOwnProperty("isLoggedIn"))   //O/P : True






//-----------------+++++++++++++++++++++++++     New Part   ++++++++++++++++++++++++++_____________________________


//New syntax to print the properties of an object multiple times

const anotherUser = {
    id: 1,
    name: "Yogesh",
}
const { name } = anotherUser
console.log(name)

//or 

const { name: naam } = anotherUser      //We can change name of the property in this method. {Ex : 'name' => 'naam'}
console.log(naam)

