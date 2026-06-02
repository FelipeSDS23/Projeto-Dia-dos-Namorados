const imagens = [
    "assets/img/jogoDaMemoria/foto1.jpeg",
    "assets/img/jogoDaMemoria/foto2.png",
    "assets/img/jogoDaMemoria/foto3.png",
    "assets/img/jogoDaMemoria/foto4.png",
    "assets/img/jogoDaMemoria/foto5.png",
    "assets/img/jogoDaMemoria/foto6.png"
];

const cartas = [...imagens, ...imagens]
    .sort(() => Math.random() - 0.5);

const grid = document.getElementById("grid");

let primeira = null;
let segunda = null;
let bloqueado = false;
let pares = 0;
let tentativas = 0;

cartas.forEach((img) => {

    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.image = img;

    card.innerHTML = `
        <div class="inner">
            <div class="front">❤️</div>
            <div class="back">
                <img src="${img}" alt="">
            </div>
        </div>
    `;

    card.addEventListener("click", () => virar(card));

    grid.appendChild(card);
});

function virar(card){

    if(
        bloqueado ||
        card === primeira ||
        card.classList.contains("flip")
    ){
        return;
    }

    card.classList.add("flip");

    if(!primeira){
        primeira = card;
        return;
    }

    segunda = card;

    tentativas++;

    document.getElementById("tentativas").innerText =
        `Tentativas: ${tentativas}`;

    bloqueado = true;

    if(primeira.dataset.image === segunda.dataset.image){

        pares++;

        primeira = null;
        segunda = null;
        bloqueado = false;

        if(pares === 6){

            document.getElementById("msg").style.display = "block";
            document.getElementById("msg").innerHTML =
                `🎉 Você encontrou todos os pares em ${tentativas} tentativas! ❤️`;

            document.getElementById("continueBtn").style.display =
                "inline-block";
        }

    }else{

        setTimeout(() => {

            primeira.classList.remove("flip");
            segunda.classList.remove("flip");

            primeira = null;
            segunda = null;

            bloqueado = false;

        }, 1000);
    }
}
