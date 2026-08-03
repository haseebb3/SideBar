const sideBarClose = document.getElementById("sideBarClose");
const sideBar = document.getElementById("sideBar");
const sideBarOpen  = document.getElementById("sideBarOpen");
const overlay = document.getElementById("overlay");

function sideBarToggleHandler(){
  sideBar.classList.toggle("active");
  overlay.classList.toggle("active");
}

// function sideBarOpenHandler(event){
//   sideBar.classList.add("active");
// }


sideBarClose.addEventListener("click", sideBarToggleHandler);
sideBarOpen.addEventListener("click", sideBarToggleHandler);
overlay.addEventListener("click", sideBarToggleHandler)






