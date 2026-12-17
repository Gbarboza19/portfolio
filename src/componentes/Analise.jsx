import { useState } from "react";
import { analises, indicadores } from "../dados.js";

export default function Analise() {
  const [selecionada, setSelecionada] = useState(0);
  const analise = analises[selecionada];
  const maior = Math.max(...analise.barras.map((barra) => barra.valor));

  return (
    <div className="analise">
      <dl className="indicadores">
        {indicadores.map((indicador) => (
          <div key={indicador.nome}>
            <dt>{indicador.nome}</dt>
            <dd>{indicador.valor}</dd>
          </div>
        ))}
      </dl>
      <div className="opcoes" role="group" aria-label="Escolha a análise">
        {analises.map((item, indice) => (
          <button
            key={item.nome}
            type="button"
            aria-pressed={indice === selecionada}
            onClick={() => setSelecionada(indice)}
          >
            {item.nome}
          </button>
        ))}
      </div>
      <p className="conclusao" aria-live="polite">{analise.conclusao}</p>
      <ul className="barras">
        {analise.barras.map((barra) => (
          <li key={barra.nome}>
            <span>{barra.nome}</span>
            <span className="trilho">
              <span
                className={barra.destaque ? "barra destaque" : "barra"}
                style={{ width: `${(barra.valor / maior) * 100}%` }}
              />
            </span>
            <strong>{barra.valor.toFixed(1).replace(".", ",")}%</strong>
          </li>
        ))}
      </ul>
      <p className="legenda">Resumo do painel, ano de 2025. Dados fictícios.</p>
    </div>
  );
}
