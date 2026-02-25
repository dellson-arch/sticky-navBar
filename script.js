var nav = document.getElementById("Nav");

document.addEventListener("wheel", function(e) {

  if (e.deltaY > 0) {
     nav.style.transform = "translateY(0)";
  } else {
    nav.style.transform = "translateY(-100%)";
  }

});