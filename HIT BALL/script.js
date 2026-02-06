let btn = document.querySelector("button");
let point = document.querySelector(".point");
let box = document.querySelector(".box");

let time = document.querySelector(".time b");
let score = document.querySelector(".score b");

btn.addEventListener("click", function () {
  let incree = 0;
  let interval = setInterval(() => {
    incree++;
    let postionx = Math.floor(Math.random() * 90);
    let postiony = Math.floor(Math.random() * 90);

    let color1 = Math.floor(Math.random() * 256);
    let color2 = Math.floor(Math.random() * 256);
    let color3 = Math.floor(Math.random() * 256);

    point.style.left = `${postionx}%`;
    point.style.top = `${postiony}%`;
    point.style.backgroundColor = `rgb(${color1} ${color2} ${color3})`;

    time.textContent = `${incree}`;
    btn.style.opacity = "0.5";
    btn.disabled = true;

    point.style.display = "block";
  }, 1000);
  let scor = 0;
  point.addEventListener("mouseenter", function () {
    scor++;
    score.textContent = `${scor}`;
  });

  let timeout = setTimeout(() => {
    clearInterval(interval);
    clearTimeout(timeout);
    btn.style.opacity = "";
    btn.disabled = false;

    let timeout2 = setTimeout(() => {
      point.style.display = "none";
      time.textContent = "0";
      score.textContent = "0";
      btn.style.opacity = "";
      btn.disabled = false;
    }, 2000);
  }, 10000);
});



