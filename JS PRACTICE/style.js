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



let box  = document.querySelector(".box")
let line = document.querySelector(".line")
let x =  0
console.log(x)
document.addEventListener("keydown",function(dets){
    console.log(dets.key)

    if(dets.key==="ArrowRight"){
        x =x+5
    }
    if(dets.key ==="ArrowLeft"){
        x = x-5
    }
     
    line.style.left =  `${x}px`
    line.style.right =  `${x}px`


})