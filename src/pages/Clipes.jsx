import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { lives } from "../data/lives";
import {
  buscarLista,
  chaves,
  salvarDadosPersistentes,
} from "../services/storage";
import "../styles/Clipes.css";

export default function Clipes({ usuario }) {
  const [parametros, setParametros] = useSearchParams();
  const meus = parametros.get("aba") === "meus";
  const [clipes, setClipes] = useState(() => buscarLista(chaves.clipes));
  const [categoria, setCategoria] = useState("Tudo");
  const [edicao, setEdicao] = useState(null);
  const [titulo, setTitulo] = useState("");
  const [exclusao, setExclusao] = useState(null);
  const [feedback, setFeedback] = useState("");
  const [link, setLink] = useState("");
  const categorias = ["Tudo", ...new Set(lives.map((live) => live.categoria))];
  const visiveis = clipes.filter(
    (c) =>
      (!meus || c.autorId === usuario.id) &&
      (categoria === "Tudo" ||
        lives.find((l) => l.id === c.liveId)?.categoria === categoria),
  );

  function salvar(proximos, mensagem) {
    try {
      salvarDadosPersistentes(chaves.clipes, proximos);
      setClipes(proximos);
      setFeedback(mensagem);
      setEdicao(null);
      setExclusao(null);
    } catch {
      setFeedback("Não foi possível salvar a alteração.");
    }
  }

  async function compartilhar(clipe) {
    const url = new URL(window.location.href);
    url.search = new URLSearchParams({
      secao: "clipes",
      clipe: clipe.id,
    }).toString();
    try {
      await navigator.clipboard.writeText(url.href);
      setFeedback("Link copiado. Disponível apenas neste navegador.");
      setLink("");
    } catch {
      setLink(url.href);
      setFeedback("Copie o link abaixo. Disponível apenas neste navegador.");
    }
  }

  const selecionado = parametros.get("clipe");
  function selecionarAba(proprios) {
    setCategoria("Tudo");
    setEdicao(null);
    setExclusao(null);
    setFeedback("");
    setLink("");
    setParametros(
      proprios ? { secao: "clipes", aba: "meus" } : { secao: "clipes" },
    );
  }
  return (
    <section className="feature-page" aria-labelledby="clipes-titulo">
      <header className="feature-heading">
        <h1 id="clipes-titulo">Clipes</h1>
        <p>
          Clipes demonstrativos armazenados neste navegador, sem vídeo real.
        </p>
      </header>
      <div
        className="feature-actions"
        role="group"
        aria-label="Visualização de clipes"
      >
        <button
          type="button"
          className="pill"
          aria-pressed={!meus}
          onClick={() => selecionarAba(false)}
        >
          Explorar clipes
        </button>
        <button
          type="button"
          className="pill"
          aria-pressed={meus}
          onClick={() => selecionarAba(true)}
        >
          Meus clipes
        </button>
      </div>
      <label className="feature-select">
        Categoria
        <select
          value={categoria}
          onChange={(e) => setCategoria(e.target.value)}
        >
          {categorias.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </label>
      <p role="status">{feedback}</p>
      {link && (
        <label className="feature-select">
          Link do clipe
          <input readOnly value={link} onFocus={(e) => e.target.select()} />
        </label>
      )}
      {!visiveis.length && (
        <p className="empty-state">
          Nenhum clipe encontrado. Abra uma transmissão para criar um clipe.
        </p>
      )}
      {selecionado && !clipes.some((c) => c.id === selecionado) && (
        <p className="empty-state">Clipe indisponível neste navegador.</p>
      )}
      <div className="lives-grid">
        {visiveis.map((c) => {
          const live = lives.find((l) => l.id === c.liveId);
          if (!live) return null;
          const dono = c.autorId === usuario.id;
          return (
            <article
              key={c.id}
              className="feature-card clip-card"
              data-highlighted={selecionado === c.id}
            >
              <div className="live-card-image">
                <img src={live.imagem} alt="" />
              </div>
              <h2>{c.titulo}</h2>
              <p>
                {live.canal} · {live.categoria} · {c.fim - c.inicio}s
              </p>
              <p>
                Criado por {c.autor} · trecho {c.inicio}–{c.fim}s
              </p>
              <Link className="pill" to={`/live/${live.id}`}>
                Ver transmissão
              </Link>
              <button className="pill" onClick={() => compartilhar(c)}>
                Compartilhar
              </button>
              {dono && (
                <>
                  <button
                    className="pill"
                    onClick={() => {
                      setEdicao(c.id);
                      setTitulo(c.titulo);
                      setExclusao(null);
                    }}
                  >
                    Editar título
                  </button>
                  <button
                    className="pill"
                    onClick={() => {
                      setExclusao(c.id);
                      setEdicao(null);
                    }}
                  >
                    Excluir
                  </button>
                </>
              )}
              {dono && edicao === c.id && (
                <form
                  className="clip-form"
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!titulo.trim())
                      return setFeedback("Informe um título.");
                    salvar(
                      clipes.map((x) =>
                        x.id === c.id ? { ...x, titulo: titulo.trim() } : x,
                      ),
                      "Título atualizado.",
                    );
                  }}
                >
                  <label>
                    Novo título
                    <input
                      value={titulo}
                      maxLength={100}
                      onChange={(e) => setTitulo(e.target.value)}
                      required
                    />
                  </label>
                  <button className="pill primary">Salvar</button>
                  <button
                    type="button"
                    className="pill"
                    onClick={() => setEdicao(null)}
                  >
                    Cancelar
                  </button>
                </form>
              )}
              {dono && exclusao === c.id && (
                <div>
                  <p>Excluir este clipe definitivamente?</p>
                  <button
                    className="pill"
                    onClick={() =>
                      salvar(
                        clipes.filter((x) => x.id !== c.id),
                        "Clipe excluído.",
                      )
                    }
                  >
                    Confirmar exclusão
                  </button>
                  <button className="pill" onClick={() => setExclusao(null)}>
                    Cancelar
                  </button>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
