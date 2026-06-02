const mensagemPresente =
"🎁 Chegamos ao final da nossa aventura... ❤️<br><br>Mas o meu presente para você ainda está esperando.<br><br>Abra o seu guarda-roupa e encontre a última surpresa. ❤️";

const mensagens = [

"❤️ Parabéns ❤️\n\nVocê chegou até o final da nossa pequena aventura.",

"Foram desafios...\nLembranças...\nMomentos especiais...\nE uma carta escrita com todo o meu amor.",

"Mas ainda existe uma última missão..."
];

const msg = document.getElementById("mensagem");
const btn = document.getElementById("btn");

let etapa = 0;

function mostrarEtapa(){

    msg.innerHTML = mensagens[etapa].replace(/\n/g,"<br>");

    etapa++;

    if(etapa < mensagens.length){

        setTimeout(mostrarEtapa,6000);

    }else{

        btn.style.display = "inline-block";

    }

}

btn.addEventListener("click",()=>{

    btn.style.display = "none";
    msg.style.display = "none";

    const presente =
        document.getElementById("presente");

    presente.style.display = "block";

    setTimeout(()=>{

        presente.style.display = "none";

        const revelacao =
            document.getElementById("revelacao");

        revelacao.style.display = "block";

        revelacao.innerHTML = mensagemPresente;

    },2500);

});

mostrarEtapa();