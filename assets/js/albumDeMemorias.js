const fotos = [

{
    imagem:"assets/img/albumDeMemorias/foto1.png",
    texto:"Tudo começou aqui. Uma conversa simples que, sem a gente imaginar, mudaria completamente nossas vidas. ❤️"
},

{
    imagem:"assets/img/albumDeMemorias/foto2.jpeg",
    texto:"O dia em que deixamos de ser apenas mensagens na tela. Eu estava nervoso, mas aquele foi um dos melhores dias da minha vida. ❤️"
},

{
    imagem:"assets/img/albumDeMemorias/foto3.jpeg",
    texto:"Muito mais do que uma aliança. Um símbolo de tudo o que construímos juntos e de tudo o que ainda vamos viver. ❤️"
},

{
    imagem:"assets/img/albumDeMemorias/foto4.png",
    texto:"Talvez uma das mensagens mais importantes que já enviei. Porque naquele momento você já tinha conquistado um lugar especial no meu coração. ❤️"
},

{
    imagem:"assets/img/albumDeMemorias/foto5.jpeg",
    texto:"Se eu pudesse escolher uma lembrança para reviver, seria difícil decidir. Porque ao seu lado até os momentos mais simples se tornam especiais. ❤️"
},

{
    imagem:"assets/img/albumDeMemorias/foto6.jpeg",
    texto:"E aqui estamos nós. Depois de tantas conversas, risadas, abraços e momentos inesquecíveis. A melhor parte é saber que nossa história ainda está só começando. ❤️"
}

];

const vistas = new Set();

function abrirFoto(index){

    document.getElementById("modal").style.display = "flex";

    document.getElementById("fotoGrande").src =
        fotos[index].imagem;

    document.getElementById("descricao").textContent =
        fotos[index].texto;

    vistas.add(index);

    document.getElementById("contador").textContent =
        vistas.size;

    if(vistas.size === fotos.length){

        document.getElementById("final").style.display =
            "block";

        document.getElementById("continuar").style.display =
            "inline-block";
    }

}

function fecharModal(){

    document.getElementById("modal").style.display = "none";

}

window.onclick = function(event){

    const modal = document.getElementById("modal");

    if(event.target === modal){

        fecharModal();

    }

}