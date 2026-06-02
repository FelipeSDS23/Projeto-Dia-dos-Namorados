const carta = `Meu amor,

Quando comecei este pequeno desafio, eu queria criar algo diferente para o nosso Dia dos Namorados.

Queria que você revivesse alguns dos momentos mais especiais da nossa história.

Desde a nossa primeira conversa até os dias de hoje, cada momento ao seu lado se tornou uma lembrança que guardo com muito carinho.

Você trouxe felicidade para dias comuns, transformou pequenos momentos em grandes memórias e fez minha vida muito melhor simplesmente por estar nela.

Eu amo o seu sorriso.
Amo o seu jeito.
Amo a forma como você cuida de mim.
Amo as nossas conversas.
Amo as nossas risadas.
Amo os nossos planos.

Obrigado por cada abraço, cada mensagem, cada momento e cada lembrança.

E se eu pudesse escolher novamente, escolheria você todas as vezes.

Feliz Dia dos Namorados ❤️

Com todo o meu amor,

Felipe ❤️`;

const textoElemento = document.getElementById("texto");

let indice = 0;

function escrever(){

    if(indice < carta.length){

        textoElemento.innerHTML =
            carta.substring(0, indice + 1) +
            '<span class="cursor">|</span>';

        indice++;

        setTimeout(escrever, 35);

    }else{

        textoElemento.innerHTML = carta;

        document.getElementById("final").style.display =
            "block";

    }

}

escrever();

function criarCoracao(){

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize =
        (20 + Math.random() * 25) + "px";

    heart.style.animationDuration =
        (8 + Math.random() * 6) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 15000);

}

setInterval(criarCoracao, 800);