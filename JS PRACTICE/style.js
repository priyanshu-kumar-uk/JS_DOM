// function abcd(){
//     console.log("hello")
// }

// return abcd 



// let a =10

// let fnc= function(){
//     console.log(a+10)
// }
// fnc()

// spread -- oject inside object ko copy nahi karta hai like ;

// {...obj}

// spread - array



// let p = new Promise((resolve, reject) => {
//   resolve("Success");
// });

// console.log(p)


//   .then(response => response.json())
//   .then(data => console.log(data));

// let apidata = 'https://fakestoreapi.com/products'

// let fetchdata = fetch(apidata)  

// async function abc() {
//     try{
//       let fetchdata =  await fetch(apidata);
//        let ans = await res.json();
//       console.log(ans)
//     }
//     catch(err){
//         console.log(err)
//     }
// }



// let usersApi = "https://fakestoreapi.com/users";

// let res = fetch(usersApi);

// res.then((val) => val.json()).then((val) => console.log(val));

// async function call() {
//   try {
//     let res = await fetch(usersApi);
//     let ans = await res.json();
//     console.log(ans);
//   } catch (error) {
//     console.log("error", error);
//   } finally{

//   }
// }



// let main  = document.querySelector("main")
// let h1  = document.querySelector("h1")


// main.addEventListener("dblclick", function(){
//     console.log("main hii")
// })


// h1.addEventListener("click", function(){
//     console.log("h1 hii")
// })



// let box  = document.querySelector(".box")
// let line = document.querySelector(".line")
// let x =  0
// console.log(x)
// document.addEventListener("keydown",function(dets){
//     console.log(dets.key)

//     if(dets.key==="ArrowRight"){
//         x =x+5
//     }
//     if(dets.key ==="ArrowLeft"){
//         x = x-5
//     }
     
//     line.style.left =  `${x}px`
//     line.style.right =  `${x}px`


// })

// Use ternary operator to check:

// If number is even → "Even"  else odd


// let i = 5%2===0? console.log("Even"):console.log("Odd")

// You have marks marks.

//  Condition:

// Marks >= 40 → "Pass"

// Else → "Fail"


// let m = 50;
// m>=40?console.log("Pass"):console.log("Fail")

// Login Status

// You have a boolean variable isLoggedIn.

// If:

// true → "Welcome User"

// false → "Please Login"

// let user = true

// user===true?console.log("Logdin User"):console.log("Invalid User")

// amount = 1200

//  Condition:

// If amount >= 1000 → "10% Discount"

// Else → "No Discount"

// let amount = 1200;

// 1200>=1000? console.log("You have 10% Discount"):console.log("you dont have ")

// nested ternary:

// Marks ≥ 90 → "A Grade"

// Marks ≥ 75 → "B Grade"

// Else → "C Grade"

// let marks = 80;

// marks>=90?console.log("a"):marks>=75?console.log("b"):console.log("Third in your class")

// let ex =  15 

// let arr = [5, 10, 15, 20];
// arr.forEach((val)=>{
//    if(val===ex){
//     console.log("True",val)
//    }else console.log("false")
// })
// 👉 Count how many even numbers are in the array.

// let arr = [1, 2, 3, 4, 5, 6];

// arr.forEach((val)=>{
//    if(val%2===0) console.log("Even = ",val.length)
// })

// 👉 Find the largest number (no Math.max).
// 👉 Remove all 20 from array.

// let arr = [10, 20, 30, 20, 40];

// arr.splice(0,1)
// console.log(arr)
// 👉 Create a new array with:

// Only even numbers

// Each even number multiplied by 2

// let arr = [1, 2, 3, 4, 5];

// let newarr = arr.filter((val)=>{
//    return val%2===0
   
// })

// console.log(newarr)


// Object me new property add karo
// Property delete kaise karte ho?
// Value update kaise hoti hai?

let obj = {
    names:"Shudhanshu",
    age: "infinite"
}

// acsses
// console.log(obj.names)
// // with in destruring
// let{names,age}=obj
// console.log(names,age)

// add
// obj.personaility =  "Handsome"
// obj.leving = "not earth"
// console.log(obj)

// update

// let data = (obj.names = "Shudhanshu Gangwar")

// let newKey = "hobby";
// obj[newKey] = "Coding";
// console.log(obj)

// Ravi ka age print karo

// let users = [
//   { name: "Amit", age: 20 },
//   { name: "Ravi", age: 25 },
//   { name: "Neha", age: 22 }
// ];

// Qes
// console.log(users[1].age)

// 👉 Total marks calculate karo

// let student = {
//   name: "Rahul",
//   marks: [70, 80, 90]
// };

// let{name,marks}=student

// marks.forEach((val)=>{
//    let data = 0
//    data  = data+val
//    console.log(data)
// })

//  id = 2 wale product ka price 250 karo

// let products = [
//   { 
//     id: 1, 
//     price: 100 },
//   { 
//     id: 2, 
//     price: 200 
// }
// ];

// products.map(({id,price})=>{
//     console.log(id,price)
// })

// let{id,price}=products[1]
// let{id,price}=products


// price = price+50;
// console.log(price)


//  Filter (MOST IMPORTANT)
//  Age ≥ 21 wale users nikaalo

// let users = [
//   { 
//     name: "A",
//      age: 18 
//     },
//   { 
//     name: "B", 
//     age: 22 
// },
//   { 
//     name: "C",
//      age: 25 
//     }
// ];


// let{name,age} = users

// console.log(name)

//  Get price = 400

// let data = [
//   [
//     {
//          id: 1, 
//          price: 100 
//         },
//     { 
//         id: 2,
//         price: 200
//      }
//   ],
//   [
//     { 
//         id: 3,
//         price: 300 
//     },
//     { 
//         id: 4, 
//         price: 400 
//     }
//   ]
// ];

// let[a,b]=data
// console.log(b[1].price)


//  Get "Book" ka cost

// let response = {
//   status: "success",
//   result: [{ name: "Pen", cost: 10 },{ name: "Book", cost: 50 }]
// };

// let[a,b]= response.result
// console.log(b.name,b.cost)


// let[{name,cost}] = response.result
// console.log(name)



