
document.getElementById("setBtn").addEventListener("click", setColor);
document.getElementById("randomBtn").addEventListener("click", randomColor);
document.getElementById("resetBtn").addEventListener("click", resetPage);

function setColor() {
    let input = document.getElementById("colorInput").value.trim();

    input = input.replace(/[()]/g, "").toLowerCase();

    if(input === "") {
        alert("Skriv inn en farge");
        return;
    }

    const div1 = document.getElementById("div1");
    div1.style.backgroundColor = input;
    div1.innerHTML = input;
}

function randomColor() {
    const div2 = document.getElementById("div2");
    const colors = ["red", "blue", "green", "yellow", "purple", "orange"];
    const random = colors[Math.floor(Math.random() * colors.length)];
    div2.style.backgroundColor = random;
    div2.innerHTML = random;
}

function resetPage() {
    document.getElementById("div1").style.backgroundColor = "";
    document.getElementById("div2").style.backgroundColor = "";
    document.getElementById("div1").innerHTML = "";
    document.getElementById("div2").innerHTML = "";
    document.getElementById("colorInput").value = "";
}