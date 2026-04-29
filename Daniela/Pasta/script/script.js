
const botaoJogar = document.getElementById("botaoJogar");
const diviniciojogo = document.getElementById("iniciojogo");
const caixaUniQuizDiv = document.getElementById("caixaUniQuiz");
const textoperguntas = document.getElementById("textoperguntas");

let indicePerguntas = 0
const botao = document.createElement("button");

// Arrays
const perguntasQuiz = [ 
     {pergunta:"Qual é o maior deserto do mundo?", opcoes:["Saara","Antartida","praia de torres"], resposta:"Antartida"},
     {pergunta:"Qual é a capital do Brasil?", opcoes:["RJ","SP","Brasilia"], resposta:"Brasilia"},
     {pergunta:"Qual é a capital da Austrália?", opcoes:["Palhoça","Urubici","Canguru"], resposta:"Urubici"},
     {pergunta:"Qual é o país com maior população no mundo?", opcoes:["China","India","Japão"], resposta:"India"},
     {pergunta:"Qual a linha imaginária que atravessa o Brasil?", opcoes:["Sonho","Equador","Pesadelo"], resposta:"Equador"},
     {pergunta:"Qual o oceano que banha o Brasil?", opcoes:["Atlantico","Indico","Pacifico"], resposta:"Atlantico"}
]


function iniciarjogo() {

    diviniciojogo.innerHTML = ""
    carregarQuestao(perguntasQuiz[indicePerguntas]);
    
}

function carregarQuestao(questao) {

    // tornando a DIV das questões visível
    caixaUniQuizDiv.classList.add("active");

    divtextopergunta.textContent = questao.pergunta

    //for(i=0; i< array.length; i++)
        //opcao = array[1]

    questao.opcoes.forEach(opcao => {
        const botao = document.createElement("button");
        botao.textContent = opcao;
        botao.classList.add("answer-btn");
        opcoesRespostas.appendChild(botao);
        
    });

    textoperguntas.textContent = questao.pergunta
        botao.textContent = questao.pergunta;
        botao.classList.add("answer-btn");
        botao.addEventListener("click", () => validarresposta());
        opcoesRespostas.appendChild(botao);
    //});
}


function carregarProximaQuestao(){
    indicePerguntas++;
    if(indicePerguntas < perguntasQuiz.length) 
        carregarQuestao(perguntasQuiz[indicePerguntas]);
    else
        alert(`não há mais perguntas`)
    
        function validarresposta() {}
}
