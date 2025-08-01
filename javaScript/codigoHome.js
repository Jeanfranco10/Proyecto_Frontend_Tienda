


function zoom1(e){
    document.getElementsByClassName("img").item(e).style.transform="scale(1.5,1.5)";
    document.getElementsByClassName("img").item(e).style.transition="all 1s";
    
}

function volver1(e){
    document.getElementsByClassName("img").item(e).style.transform="scale(1,1)";
    document.getElementsByClassName("img").item(e).style.transition="all 1s";

}




//codigo para mover el texto de derecha a izquierda
const textoMovi = document.getElementById("textoMov");
let posicion = 1950;
const anchoContenedor = document.querySelector(".contenedorTextoMov").offsetWidth;

function moveText() {
  posicion--;
  textoMovi.style.left = posicion + "px";
  if (posicion < -textoMovi.offsetWidth) {
    posicion = anchoContenedor;
  }
}

setInterval(moveText, 8);

///////////////////////////////////////////////////////////////////////////







