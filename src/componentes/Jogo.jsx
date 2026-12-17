import { useEffect, useRef, useState } from "react";

const LARGURA = 760;
const ALTURA = 300;
const CHAO = 240;
const PASSO = 1000 / 60;

function criarPartida() {
  return {
    robo: { x: 70, y: CHAO - 48, largura: 40, altura: 48, velocidade: 0, pulando: false },
    caixas: [],
    quadro: 0,
    velocidade: 2.6,
    pontos: 0,
    acabou: false,
  };
}

function lerRecorde() {
  try {
    return Number(localStorage.getItem("recorde")) || 0;
  } catch {
    return 0;
  }
}

function salvarRecorde(valor) {
  try {
    localStorage.setItem("recorde", valor);
  } catch {
    return;
  }
}

function desenhar(ctx, partida) {
  const { robo, caixas } = partida;
  ctx.fillStyle = "#dcebf7";
  ctx.fillRect(0, 0, LARGURA, ALTURA);

  ctx.fillStyle = "#f3cf6b";
  ctx.beginPath();
  ctx.arc(660, 60, 30, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#b4d3c6";
  ctx.beginPath();
  ctx.arc(200, 330, 170, 0, Math.PI * 2);
  ctx.arc(540, 380, 240, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#22303f";
  ctx.fillRect(0, CHAO, LARGURA, ALTURA - CHAO);

  caixas.forEach((caixa) => {
    ctx.fillStyle = "#a9713f";
    ctx.fillRect(caixa.x, caixa.y, caixa.largura, caixa.altura);
    ctx.strokeStyle = "#5c3a1c";
    ctx.lineWidth = 2;
    ctx.strokeRect(caixa.x + 1, caixa.y + 1, caixa.largura - 2, caixa.altura - 2);
  });

  const { x, y } = robo;
  ctx.fillStyle = "#22303f";
  ctx.fillRect(x + 19, y, 2, 8);
  ctx.fillRect(x + 8, y + 40, 8, 8);
  ctx.fillRect(x + 24, y + 40, 8, 8);
  ctx.fillStyle = "#f28c28";
  ctx.fillRect(x + 6, y + 6, 28, 18);
  ctx.fillStyle = "#2a9d8f";
  ctx.fillRect(x, y + 24, 40, 17);
  ctx.fillStyle = "white";
  ctx.fillRect(x + 12, y + 11, 6, 7);
  ctx.fillRect(x + 23, y + 11, 6, 7);
}

function avancar(partida) {
  const { robo } = partida;
  partida.quadro++;
  if (partida.quadro % 110 === 0) {
    const altura = 30 + Math.random() * 35;
    partida.caixas.push({ x: LARGURA, y: CHAO - altura, largura: 24, altura, passou: false });
  }
  if (partida.quadro % 300 === 0) partida.velocidade += 0.25;

  robo.velocidade += 0.35;
  robo.y += robo.velocidade;
  if (robo.y + robo.altura > CHAO) {
    robo.y = CHAO - robo.altura;
    robo.velocidade = 0;
    robo.pulando = false;
  }

  partida.caixas.forEach((caixa) => {
    caixa.x -= partida.velocidade;
    if (!caixa.passou && caixa.x + caixa.largura < robo.x) {
      caixa.passou = true;
      partida.pontos++;
    }
    if (
      robo.x < caixa.x + caixa.largura &&
      robo.x + robo.largura > caixa.x &&
      robo.y + robo.altura > caixa.y
    ) {
      partida.acabou = true;
    }
  });
  partida.caixas = partida.caixas.filter((caixa) => caixa.x + caixa.largura > 0);
}

export default function Jogo() {
  const tela = useRef(null);
  const partida = useRef(criarPartida());
  const [rodando, setRodando] = useState(false);
  const [jogou, setJogou] = useState(false);
  const [pontos, setPontos] = useState(0);
  const [recorde, setRecorde] = useState(lerRecorde);

  function pular() {
    const { robo } = partida.current;
    if (!robo.pulando) {
      robo.velocidade = -10;
      robo.pulando = true;
    }
  }

  function iniciar() {
    partida.current = criarPartida();
    setPontos(0);
    setJogou(true);
    setRodando(true);
  }

  useEffect(() => {
    const ctx = tela.current.getContext("2d");
    desenhar(ctx, partida.current);
    if (!rodando) return;

    let animacao;
    let anterior = performance.now();
    let acumulado = 0;

    function animar(agora) {
      acumulado += Math.min(agora - anterior, 100);
      anterior = agora;
      while (acumulado >= PASSO && !partida.current.acabou) {
        avancar(partida.current);
        acumulado -= PASSO;
      }
      desenhar(ctx, partida.current);
      setPontos(partida.current.pontos);

      if (partida.current.acabou) {
        const total = partida.current.pontos;
        if (total > lerRecorde()) {
          salvarRecorde(total);
          setRecorde(total);
        }
        setRodando(false);
        return;
      }
      animacao = requestAnimationFrame(animar);
    }

    function aoTeclar(evento) {
      if (evento.code === "Space") {
        evento.preventDefault();
        pular();
      }
    }

    animacao = requestAnimationFrame(animar);
    window.addEventListener("keydown", aoTeclar);
    return () => {
      cancelAnimationFrame(animacao);
      window.removeEventListener("keydown", aoTeclar);
    };
  }, [rodando]);

  return (
    <div className="jogo">
      <div className="cenario">
        <canvas
          ref={tela}
          width={LARGURA}
          height={ALTURA}
          role="img"
          aria-label="Jogo Robô Saltador: um robô pula caixas em um cenário com colinas e sol"
          onPointerDown={() => rodando && pular()}
        />
      </div>
      <div className="jogo-barra">
        {rodando ? (
          <p>Pule com Espaço ou toque na tela</p>
        ) : (
          <button type="button" className="botao" onClick={iniciar}>
            {jogou ? "Jogar de novo" : "Jogar"}
          </button>
        )}
        {jogou && <p className="placar">Pontos: {pontos}. Recorde: {recorde}.</p>}
      </div>
    </div>
  );
}
