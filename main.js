
//رسالة  
const bth = document.getElementById("btn");

bth.addEventListener("click", function () {
    alert("Hello")
});

// dark mode
const themeBtn = document.getElementById("theme-btn");

themeBtn.addEventListener("click", function () {
    // document.body.classList.toggle("dark");
    document.getElementById("planning").classList.toggle("hide");
});
