let btn = document.querySelector("button");
let main = document.querySelector("main")

btn.addEventListener("click", function () {

    let card = document.createElement("div")
    main.appendChild(card)

    card.style.height = "100px"
    card.style.width = "100px"
    
    card.style.backgroundColor = "red"

    card.style.position = "absolute"

   let x =  Math.random()*90
   let y =  Math.random()*90

   let c1 = Math.floor(Math.random()*256)
   let c2 = Math.floor(Math.random()*256)
   let c3 = Math.floor(Math.random()*256)

   let rot = Math.floor(Math.random()*360)

   card.style.top = `${x}%`
   card.style.left = `${y}%`
  
   card.style.backgroundColor = `rgb(${c1},${c2},${c3})`

   card.style.rotate = `${rot}deg`

});
