var time = 20;
var score = -10;
var pagal = 0;
function incree() {
    score += 10;
    document.querySelector("#sco").textContent = score;
}

function khus() {
    var khu = "";

    for (var i = 1; i <= 270; i++) {
        var k = Math.floor(Math.random() * 10)          // that used no. print diffrent diffrent 2. math.floor used only print interger value

        khu += `<div class="bub">${k} </div>`;     // += ka used value agge bdti rhe add hoti rhe 
    }
    document.querySelector(".bubble").innerHTML = khu;
}
function timer() {
    setInterval(function () {
        if (time > 0) {
            time--;
            document.querySelector("#kalu").textContent = time;
        }
        else {
            clearInterval(time);
            document.querySelector(".bubble").innerHTML = `<h1>GAME OVER</h1>`;
            
        }
    }, 1000)
}
function hiter() {
    pagal = Math.floor(Math.random() * 10);
    document.querySelector("#hitlar").textContent = pagal;
}
document.querySelector(".bubble").addEventListener("click", function (dets) {
    var click = Number(dets.target.textContent);
    if (click === pagal) {
        incree();
        hiter();
        khus();
    }
});

incree();
hiter();
timer();
khus();