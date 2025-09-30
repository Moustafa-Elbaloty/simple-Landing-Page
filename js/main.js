let navIcon = document.querySelector(".icon-nav")
let list = document.querySelector(".links")
//show and hidden list
navIcon.addEventListener("click", () => {
    list.classList.toggle("show")
})
//put year in footer
let year = document.querySelector(".year")
year.textContent = new Date().getFullYear()