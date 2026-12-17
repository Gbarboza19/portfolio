import Analise from "./Analise.jsx";
import Jogo from "./Jogo.jsx";

function Visual({ projeto }) {
  if (projeto.visual === "analise") return <Analise />;
  if (projeto.visual === "jogo") return <Jogo />;
  if (projeto.visual === "telas") {
    return (
      <div className="telas">
        {projeto.telas.map((tela) => (
          <img key={tela.descricao} src={tela.imagem} alt={tela.descricao} width="440" height="953" loading="lazy" />
        ))}
      </div>
    );
  }
  return null;
}

export default function Projeto({ projeto }) {
  const semVisual = projeto.visual === "nenhum";

  return (
    <article className={semVisual ? "projeto sem-visual" : "projeto"}>
      <div className="projeto-titulo">
        <h3>{projeto.nome}</h3>
        <p>{projeto.tipo}</p>
      </div>
      {!semVisual && (
        <div className="projeto-visual">
          <Visual projeto={projeto} />
        </div>
      )}
      <div className="projeto-texto">
        <p>{projeto.problema}</p>
        <p>{projeto.solucao}</p>
        {projeto.participacao && <p><strong>{projeto.participacao}</strong></p>}
        <ul>
          {projeto.resultados.map((resultado) => (
            <li key={resultado}>{resultado}</li>
          ))}
        </ul>
        <p className="ferramentas">{projeto.ferramentas.join(", ")}</p>
        {projeto.link && <a href={projeto.link}>Ver código de {projeto.nome}</a>}
      </div>
    </article>
  );
}
