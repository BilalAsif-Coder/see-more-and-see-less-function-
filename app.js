let para = document.getElementById("para")
let btn = document.getElementById("btn1")

function togglePara() {
    if (para.style.display === "none") {
        para.style.display = "block"
        btn.innerText = "See Less"
    } else {
        para.style.display = "none"
        btn.innerText = "See More"
    }
}