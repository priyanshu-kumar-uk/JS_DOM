// first submit hone sai rokna hai form ko
// Sabki input ki value ko nikalna hai
// html mai ek card crate karo usme first your profile picture  name  stream  paragraph
// profile inside img tag
// name h1
// stream h1
// para p

// than you will create card  in js logic same as

let forms = document.querySelector("form");
let main = document.querySelector(".main");

let inputes = document.querySelectorAll("input");

forms.addEventListener("submit", function (dets) {
  dets.preventDefault();
  //    console.log( inputes[0].value, inputes[1].value)

  let card = document.createElement("div");
  card.classList.add("card");

  let profile = document.createElement("div");
  profile.classList.add("profile");

  let images = document.createElement("img");
  images.setAttribute("src", inputes[0].value)
  let h1 = document.createElement('h1')
  h1.textContent = inputes[1].value

  let h5 = document.createElement('h5')
  h5.textContent = inputes[2].value

  let p = document.createElement('p')
  p.textContent = inputes[3].value

   main.appendChild(card)

   profile.appendChild(images)
   card.appendChild(profile)
   
  
   card.appendChild(h1)
   card.appendChild(h5)
   card.appendChild(p)



   inputes.forEach(function(e){
    if(e.type !=="submit"){
        e.value = ""
    }
   })
});
