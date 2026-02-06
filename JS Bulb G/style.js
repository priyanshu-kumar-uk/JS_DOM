let btn = document.querySelector("button")

let circle =  document.querySelector(".circle")

let container = document.querySelector(".con")


let change = true
btn.addEventListener("click", function(){
    let random1 = Math.floor(Math.random()*256)
    let random2 = Math.floor(Math.random()*256)
    let random3 = Math.floor(Math.random()*256)

    if(change){
        change =  false
        circle.style.backgroundColor =`rgb(${random1} ${random2} ${random3})`
        container.style.backgroundColor =`rgb(${random3} ${random1} ${random2})`
        btn.textContent ="ON"
    }
    else  {    
        change =  true
        btn.textContent = "OFF"
        circle.style.backgroundColor = "black"
        container.style.backgroundColor ="white"
    }
})