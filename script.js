function imprimirPDF(){
  window.print();
}

function cambiarModo(){
  document.body.classList.toggle("oscuro");

  const boton = document.getElementById("modoBtn");

  if(document.body.classList.contains("oscuro")){
    boton.innerHTML = "☀️";
  }else{
    boton.innerHTML = "🌙";
  }
}

function subir(){
  window.scrollTo({
    top:0,
    behavior:"smooth"
  });
}

const elementos = document.querySelectorAll(".animar");

function mostrarElementos(){
  elementos.forEach(elemento => {
    const posicion = elemento.getBoundingClientRect().top;

    if(posicion < window.innerHeight - 100){
      elemento.classList.add("mostrar");
    }
  });
}

window.addEventListener("scroll", mostrarElementos);

function dibujarEjes(ctx, w, h){
  ctx.clearRect(0,0,w,h);
  ctx.strokeStyle = "#f4a6c8";
  ctx.lineWidth = 1;

  for(let x=0; x<w; x+=30){
    ctx.beginPath();
    ctx.moveTo(x,0);
    ctx.lineTo(x,h);
    ctx.stroke();
  }

  for(let y=0; y<h; y+=30){
    ctx.beginPath();
    ctx.moveTo(0,y);
    ctx.lineTo(w,y);
    ctx.stroke();
  }

  ctx.strokeStyle = "#7b1b4b";
  ctx.lineWidth = 2;

  ctx.beginPath();
  ctx.moveTo(w/2,0);
  ctx.lineTo(w/2,h);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(0,h/2);
  ctx.lineTo(w,h/2);
  ctx.stroke();
}

function graficar(canvasId, tipo){
  const canvas = document.getElementById(canvasId);
  if(!canvas) return;

  canvas.width = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;

  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;

  dibujarEjes(ctx,w,h);

  ctx.strokeStyle = "#e91e63";
  ctx.lineWidth = 3;
  ctx.beginPath();

  for(let px=0; px<w; px++){
    let x = (px - w/2) / 30;
    let y;

    if(tipo === "lineal"){
      y = 2*x + 1;
    }

    if(tipo === "cuadratica"){
      y = x*x - 2;
    }

    if(tipo === "seno"){
      y = Math.sin(x) * 2;
    }

    let py = h/2 - y*30;

    if(px === 0){
      ctx.moveTo(px,py);
    }else{
      ctx.lineTo(px,py);
    }
  }

  ctx.stroke();

  ctx.fillStyle = "#b01257";
  ctx.font = "16px Arial";

  if(tipo === "lineal") ctx.fillText("y = 2x + 1", 20, 30);
  if(tipo === "cuadratica") ctx.fillText("y = x² - 2", 20, 30);
  if(tipo === "seno") ctx.fillText("y = sen(x)", 20, 30);
}

function graficaDecorativa(){
  const canvas = document.getElementById("graficaPortada");
  if(!canvas) return;

  canvas.width = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;

  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;

  dibujarEjes(ctx,w,h);

  ctx.strokeStyle = "#e91e63";
  ctx.lineWidth = 4;
  ctx.beginPath();

  for(let px=0; px<w; px++){
    let x = (px - w/2) / 35;
    let y = x*x - 2;
    let py = h/2 - y*25;

    if(px === 0){
      ctx.moveTo(px,py);
    }else{
      ctx.lineTo(px,py);
    }
  }

  ctx.stroke();

  ctx.fillStyle = "#d63384";
  ctx.font = "18px Arial";
  ctx.fillText("f(x)=x²-2", 25, 35);
}

window.onload = function(){
  document.getElementById("anio").innerHTML = new Date().getFullYear();

  mostrarElementos();

  graficar("graficaLineal","lineal");
  graficar("graficaCuadratica","cuadratica");
  graficar("graficaSeno","seno");
  graficaDecorativa();
};

window.addEventListener("resize", function(){
  graficar("graficaLineal","lineal");
  graficar("graficaCuadratica","cuadratica");
  graficar("graficaSeno","seno");
  graficaDecorativa();
});