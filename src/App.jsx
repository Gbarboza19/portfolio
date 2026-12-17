import { contato, habilidades, projetos, resumo, trajetoria } from "./dados.js";
import Contatos from "./componentes/Contatos.jsx";
import Projeto from "./componentes/Projeto.jsx";

export default function App() {
  return (
    <>
      <header className="cabecalho">
        <div className="limite cabecalho-linha">
          <a className="marca" href="#inicio">Gabriel Barboza</a>
          <nav aria-label="Principal">
            <a href="#projetos">Projetos</a>
            <a href="#trajetoria">Trajetória</a>
            <a href="#contato">Contato</a>
          </nav>
        </div>
      </header>

      <main id="inicio">
        <section className="limite apresentacao">
          <div>
            <h1>Gabriel Martins Barboza</h1>
            <p className="chamada">
              Transformo problemas do dia a dia em painéis, aplicativos e sistemas que as pessoas conseguem usar.
            </p>
            <div className="acoes">
              <a className="botao" href="#projetos">Ver projetos</a>
              <a className="botao botao-claro" href={contato.github}>GitHub</a>
            </div>
          </div>
          <dl className="resumo">
            {resumo.map((item) => (
              <div key={item.titulo}>
                <dt>{item.titulo}</dt>
                <dd>{item.texto}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="projetos" className="limite projetos">
          <h2>Projetos</h2>
          {projetos.map((projeto) => (
            <Projeto key={projeto.id} projeto={projeto} />
          ))}
        </section>

        <section id="trajetoria" className="trajetoria">
          <div className="limite trajetoria-colunas">
            <div>
              <h2>Trajetória</h2>
              <ol className="etapas">
                {trajetoria.map((etapa) => (
                  <li key={etapa.titulo}>
                    <p className="periodo">{etapa.periodo}</p>
                    <h3>{etapa.titulo}, {etapa.local}</h3>
                    <p>{etapa.texto}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h2>Habilidades</h2>
              <dl className="habilidades">
                {habilidades.map((grupo) => (
                  <div key={grupo.area}>
                    <dt>{grupo.area}</dt>
                    <dd>{grupo.itens.join(", ")}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      </main>

      <footer id="contato" className="rodape">
        <div className="limite rodape-linha">
          <div>
            <h2>Contato</h2>
            <p>Estou disponível para entrevistas de estágio.</p>
          </div>
          <div className="rodape-links">
            <Contatos contato={contato} />
          </div>
        </div>
      </footer>
    </>
  );
}
