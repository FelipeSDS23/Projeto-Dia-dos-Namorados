// Corações flutuando
for(let i=0;i<20;i++){
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = '❤';
    heart.style.left = Math.random()*100 + 'vw';
    heart.style.fontSize = (Math.random()*25+15)+'px';
    heart.style.animationDuration = (Math.random()*4+4)+'s';
    document.body.appendChild(heart);
}

// Formata automaticamente DD/MM
const input = document.getElementById('senha');

input.addEventListener('input', (e) => {
    let valor = e.target.value.replace(/\D/g,'');

    if(valor.length > 2){
        valor = valor.substring(0,2) + '/' + valor.substring(2,4);
    }

    e.target.value = valor;
});

function verificarSenha(){
    const senha = document.getElementById('senha').value;

    if(senha === '16/01'){
        // próxima página
        window.location.href = 'jogoDaMemoria.html';
    }else{
        document.getElementById('erro').style.display = 'block';
    }
}