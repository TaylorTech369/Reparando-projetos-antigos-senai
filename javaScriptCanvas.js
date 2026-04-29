const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

let estado = 'menu'; // menu | jogo | config

// jogador
const jogador = {
  x: 450,
  y: 300,
  largura: 100,
  altura: 100,
  img: new Image(),
  direcao: 'direita',
  velocidade: 5
};
jogador.img.src = 'imagens/garotoPixelDireita.png';

// imagens
const fundoMenu = new Image();
fundoMenu.src = "https://i.pinimg.com/originals/66/94/11/669411a8a3da9affd30c9f89364918f2.gif";

const fundoJogo = new Image();
fundoJogo.src = 'imagens/gramado1.png';

const fundoConfig = new Image();
fundoConfig.src = 'imagens/fundoCinza.png';

// controle
const teclas = {};

document.addEventListener('keydown', (e) => teclas[e.key.toLowerCase()] = true);
document.addEventListener('keyup', (e) => delete teclas[e.key.toLowerCase()]);

canvas.addEventListener('click', (e) => {
  const { offsetX, offsetY } = e;

  // Botões do Menu
  if (estado === 'menu') {
    if (clicou(offsetX, offsetY, 400, 250, 200, 50)) {
      estado = 'jogo';
    } else if (clicou(offsetX, offsetY, 400, 320, 200, 50)) {
      estado = 'config';
    } else if (clicou(offsetX, offsetY, 400, 390, 200, 50)) {
      window.close();
    }
  }
});

// checa se clicou em botão
function clicou(x, y, bx, by, bw, bh) {
  return x >= bx && x <= bx + bw && y >= by && y <= by + bh;
}

// desenha botão
function desenharBotao(texto, x, y, largura, altura) {
  ctx.fillStyle = 'rgba(30, 141, 87, 0.25)';
  ctx.strokeStyle = 'rgba(7, 255, 143, 0.505)';
  ctx.lineWidth = 2;
  ctx.fillRect(x, y, largura, altura);
  ctx.strokeRect(x, y, largura, altura);

  ctx.fillStyle = 'rgba(7, 255, 143, 0.9)';
  ctx.font = 'bold 16px Playfair Display';
  ctx.textAlign = 'center';
  ctx.fillText(texto, x + largura / 2, y + altura / 2 + 6);
}

// loop principal
function loop() {
  atualizar();
  desenhar();
  requestAnimationFrame(loop);
}

function atualizar() {
  if (estado === 'jogo') {
    if (teclas['w']) jogador.y -= jogador.velocidade;
    if (teclas['s']) jogador.y += jogador.velocidade;
    if (teclas['a']) {
      jogador.x -= jogador.velocidade;
      jogador.img.src = 'imagens/garotoPixelEsquerda.png';
    }
    if (teclas['d']) {
      jogador.x += jogador.velocidade;
      jogador.img.src = 'imagens/garotoPixelDireita.png';
    }
  }
}

function desenhar() {
  // Fundo
  if (estado === 'menu') {
    ctx.drawImage(fundoMenu, 0, 0, canvas.width, canvas.height);

    // Título
    ctx.font = 'italic 40px Playfair Display';
    ctx.fillStyle = '#00ff669a';
    ctx.textAlign = 'center';
    ctx.shadowColor = '#00ff5991';
    ctx.shadowBlur = 10;
    ctx.fillText('Bem vindo, Aventureiro', canvas.width / 2, 150);
    ctx.shadowBlur = 0;

    // Botões
    desenharBotao('Iniciar', 400, 250, 200, 50);
    desenharBotao('Configurações', 400, 320, 200, 50);
    desenharBotao('Sair', 400, 390, 200, 50);

  } else if (estado === 'jogo') {
    ctx.drawImage(fundoJogo, 0, 0, canvas.width, canvas.height);
    ctx.drawImage(jogador.img, jogador.x, jogador.y, jogador.largura, jogador.altura);

  } else if (estado === 'config') {
    ctx.drawImage(fundoConfig, 0, 0, canvas.width, canvas.height);
    ctx.fillStyle = 'white';
    ctx.font = '24px Playfair Display';
    ctx.fillText('Configurações (em construção)', canvas.width / 2, canvas.height / 2);
  }
}

// inicia
loop();
