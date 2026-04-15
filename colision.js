const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

let objetos = [];
let contador = 0;
const MAX_OBJETOS = 12;

// 🔥 IMÁGENES
const imagenesSrc = [
    "https://cdn-icons-png.flaticon.com/512/616/616408.png",
    "https://cdn-icons-png.flaticon.com/512/616/616430.png",
    "https://cdn-icons-png.flaticon.com/512/616/616438.png",
    "https://cdn-icons-png.flaticon.com/512/616/616490.png"
];

let imagenes = [];
imagenesSrc.forEach(src => {
    let img = new Image();
    img.src = src;
    imagenes.push(img);
});

// ==========================
// CLASE OBJETO
// ==========================
class Objeto{
    constructor(){
        this.reset();
    }

    reset(){
        this.x = Math.random() * canvas.width;

        // 🔥 diferente tiempo de aparición
        this.y = Math.random() * -canvas.height;

        this.size = 40 + Math.random() * 40;

        // 🔥 velocidad FIJA por objeto
        this.speed = 1 + Math.random() * 5;

        // 🔥 imagen aleatoria
        this.img = imagenes[Math.floor(Math.random() * imagenes.length)];
    }

    draw(){
        ctx.drawImage(this.img, this.x, this.y, this.size, this.size);
    }

    update(){
        this.y += this.speed;

        // 🔥 infinito
        if(this.y > canvas.height){
            this.reset();
        }
    }
}

// ==========================
// CREAR OBJETOS
// ==========================
function crearObjetos(){
    for(let i=0; i<MAX_OBJETOS; i++){
        objetos.push(new Objeto());
    }
}

// ==========================
// CLICK
// ==========================
canvas.addEventListener("click", function(e){
    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    objetos = objetos.filter(obj => {

        if(
            mouseX > obj.x &&
            mouseX < obj.x + obj.size &&
            mouseY > obj.y &&
            mouseY < obj.y + obj.size
        ){
            contador++;
            return false;
        }

        return true;
    });

    // 🔥 SIEMPRE MANTENER OBJETOS
    while(objetos.length < MAX_OBJETOS){
        objetos.push(new Objeto());
    }
});

// ==========================
// CONTADOR
// ==========================
function dibujarContador(){
    ctx.fillStyle = "white";
    ctx.font = "22px Arial";
    ctx.fillText("Score: " + contador, canvas.width - 150, 30);
}

// ==========================
// LOOP
// ==========================
function animar(){
    ctx.clearRect(0,0,canvas.width,canvas.height);

    objetos.forEach(obj => {
        obj.update();
        obj.draw();
    });

    dibujarContador();

    requestAnimationFrame(animar);
}

// INICIO
crearObjetos();
animar();