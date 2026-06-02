const perguntas = [

{
    pergunta: "🎬 Qual filme assistimos mais vezes?",
    opcoes: [
        "Bob Esponja: Em Busca da Calça Quadrada",
        "Férias Frustradas",
        "Avatar: Fogo e Cinzas",
        "Como Eu Era Antes de Você"
    ],
    correta: 2
},

{
    pergunta: "😊 Qual foi a primeira coisa que me chamou atenção em você?",
    opcoes: [
        "Seu sorriso",
        "Seu olhar",
        "Seu jeito de conversar",
        "Tudo junto ❤️"
    ],
    correta: 3
},

{
    pergunta: "🎵 Qual dessas músicas mais me lembra você?",
    opcoes: [
        "Perfect — Ed Sheeran",
        "All of Me — John Legend",
        "Can't Help Falling in Love — Elvis Presley",
        "Until I Found You — Stephen Sanchez"
    ],
    correta: 2
},

{
    pergunta: "❤️ Qual foi o momento em que percebi que estava apaixonado?",
    opcoes: [
        "💬 Nossa primeira conversa",
        "☕ Nosso primeiro encontro",
        "💋 Nosso primeiro beijo",
        "❤️ Quando percebi que queria passar todos os dias ao seu lado"
    ],
    correta: 3
},

{
    pergunta: "🥰 O que eu mais amo em você?",
    opcoes: [
        "😊 Seu sorriso",
        "🤗 Seu abraço",
        "🥰 Seu jeito de cuidar de mim",
        "❤️ Tudo isso e muito mais"
    ],
    correta: 3
}

];

let perguntaAtual = 0;
let acertos = 0;

const perguntaEl = document.getElementById("pergunta");
const opcoesEl = document.getElementById("opcoes");
const progressEl = document.getElementById("progress");

function carregarPergunta(){

    const atual = perguntas[perguntaAtual];

    perguntaEl.textContent = atual.pergunta;

    opcoesEl.innerHTML = "";

    atual.opcoes.forEach((opcao,index)=>{

        const btn = document.createElement("div");

        btn.classList.add("opcao");

        btn.textContent = opcao;

        btn.onclick = ()=>responder(index);

        opcoesEl.appendChild(btn);

    });

    progressEl.style.width =
        ((perguntaAtual)/perguntas.length)*100 + "%";
}

function responder(indice){

    const atual = perguntas[perguntaAtual];

    if(indice === atual.correta){
        acertos++;
    }

    perguntaAtual++;

    if(perguntaAtual < perguntas.length){

        carregarPergunta();

    }else{

        mostrarResultado();
    }
}

function mostrarResultado(){

    document.getElementById("quiz").style.display = "none";

    document.getElementById("resultado").style.display = "block";

    if(acertos >= 4){

        document.getElementById("tituloResultado").innerHTML =
        "❤️ Parabéns ❤️";

        document.getElementById("textoResultado").innerHTML =
        `
        Você acertou ${acertos} de ${perguntas.length} perguntas.<br><br>

        Cada resposta me fez lembrar de momentos que guardo com muito carinho.<br><br>

        Mas ainda existe uma surpresa esperando por você... ✨
        `;
    }
    else{

        document.getElementById("tituloResultado").innerHTML =
        "❤️ Quase lá ❤️";

        document.getElementById("textoResultado").innerHTML =
        `
        Você acertou ${acertos} de ${perguntas.length}.<br><br>

        Mas como eu sou bonzinho, vou deixar você continuar mesmo assim. 😘
        `;
    }

    progressEl.style.width = "100%";
}

carregarPergunta();