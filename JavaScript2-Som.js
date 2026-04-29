
const jogador = document.getElementById('jogador');
const somPasso = document.getElementById('somPasso');

const larguraTela = window.innerWidth;
const alturaTela = window.innerHeight;
const larguraJogador = 100;
const alturaJogador = 100;

let x = (larguraTela / 2) - (larguraJogador / 2);
let y = (alturaTela / 2) - (alturaJogador / 2);

jogador.style.left = x + 'px';
jogador.style.top = y + 'px';

const teclasAtivas = {};
const teclasDeMovimento = ['1','2','3','4','6','7','8','9'];

let andando = false;

document.addEventListener('keydown', (event) => {
    teclasAtivas[event.key] = true;
});

document.addEventListener('keyup', (event) => {
    delete teclasAtivas[event.key];
});

function algumaTeclaDirecionalReal() {
    return teclasDeMovimento.some(tecla => teclasAtivas[tecla]);
}

function tocarSomPasso() {
    if (somPasso.paused) {
        somPasso.currentTime = 0;
        somPasso.play();
    }
}

function pararSomPasso() {
    somPasso.pause();
    somPasso.currentTime = 0;
}

function atualizarMovimento() {
    const passo = teclasAtivas['Shift'] ? 3 : 1.5;
    const movendoAgora = algumaTeclaDirecionalReal();

    if (teclasAtivas['5']) {
        x = (window.innerWidth / 2) - (larguraJogador / 2);
        y = (window.innerHeight / 2) - (alturaJogador / 2);
    }

    if (movendoAgora) {
        if (teclasAtivas['8']) y -= passo;
        if (teclasAtivas['2']) y += passo;
        if (teclasAtivas['4']) x -= passo;
        if (teclasAtivas['6']) x += passo;
        if (teclasAtivas['7']) { x -= passo; y -= passo; }
        if (teclasAtivas['9']) { x += passo; y -= passo; }
        if (teclasAtivas['1']) { x -= passo; y += passo; }
        if (teclasAtivas['3']) { x += passo; y += passo; }
    }

    jogador.style.left = x + 'px';
    jogador.style.top = y + 'px';

    // Gerenciar som de passo
    if (movendoAgora && !andando) {
        andando = true;
        jogador.src = "Imagens/andando.gif"; // Sprite de andar
        tocarSomPasso();
    } else if (!movendoAgora && andando) {
        andando = false;
        jogador.src = "Imagens/parado.png"; // Sprite parado
        pararSomPasso();
    }

    requestAnimationFrame(atualizarMovimento);
}

atualizarMovimento();
