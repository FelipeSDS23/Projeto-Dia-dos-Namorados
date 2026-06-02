// DATA DO INÍCIO DO NAMORO
const inicio = new Date(2026, 0, 16, 0, 0, 0);
// Janeiro = mês 0 no JavaScript

function atualizarContador(){

    const agora = new Date();

    let diferenca = agora.getTime() - inicio.getTime();

    if(diferenca < 0){
        diferenca = 0;
    }

    const dias = Math.floor(
        diferenca / (1000 * 60 * 60 * 24)
    );

    const horas = Math.floor(
        (diferenca % (1000 * 60 * 60 * 24))
        / (1000 * 60 * 60)
    );

    const minutos = Math.floor(
        (diferenca % (1000 * 60 * 60))
        / (1000 * 60)
    );

    const segundos = Math.floor(
        (diferenca % (1000 * 60))
        / 1000
    );

    document.getElementById("dias").textContent = dias;
    document.getElementById("horas").textContent = horas;
    document.getElementById("minutos").textContent = minutos;
    document.getElementById("segundos").textContent = segundos;
}

atualizarContador();
setInterval(atualizarContador, 1000);

function verificarResposta(){

    const resposta = document
        .getElementById("resposta")
        .value
        .trim()
        .toLowerCase();

    // ALTERE AQUI PARA A RESPOSTA CERTA
    const respostaCorreta = "shopping";

    if(resposta === respostaCorreta){

        document.getElementById("erro").style.display = "none";

        document.getElementById("acerto").style.display = "block";

        document.getElementById("btnConfirmar").style.display = "none";

        document.getElementById("resposta").disabled = true;

        document.getElementById("continuar").style.display = "inline-block";

    }else{

        document.getElementById("erro").style.display = "block";
    }
}