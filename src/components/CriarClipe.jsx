import { useState, useRef } from "react";
import { Scissors } from "lucide-react";
import { Link } from "react-router-dom";
import {
  buscarLista,
  chaves,
  salvarDadosPersistentes,
} from "../services/storage";
import "../styles/Clipes.css";

export default function CriarClipe({ live, usuario }) {
  const dialogo = useRef(null);
  const [titulo, setTitulo] = useState("");
  const [inicio, setInicio] = useState("0");
  const [fim, setFim] = useState("30");
  const [erro, setErro] = useState("");
  const [criado, setCriado] = useState(false);

  function abrir() {
    setTitulo("");
    setInicio("0");
    setFim("30");
    setErro("");
    setCriado(false);
    dialogo.current.showModal();
  }

  function criar(event) {
    event.preventDefault();
    const a = Number(inicio),
      b = Number(fim);
    if (!titulo.trim() || titulo.trim().length > 100)
      return setErro("Informe um título de até 100 caracteres.");
    if (
      !inicio.trim() ||
      !fim.trim() ||
      !Number.isInteger(a) ||
      !Number.isInteger(b) ||
      a < 0 ||
      b > 3600 ||
      b - a < 5 ||
      b - a > 60
    ) {
      return setErro(
        "Escolha um trecho de 5 a 60 segundos dentro da janela simulada de uma hora.",
      );
    }
    try {
      const clipe = {
        id: crypto.randomUUID(),
        autorId: usuario.id,
        autor: usuario.nome,
        liveId: live.id,
        titulo: titulo.trim(),
        inicio: a,
        fim: b,
        criadoEm: Date.now(),
      };
      salvarDadosPersistentes(chaves.clipes, [
        clipe,
        ...buscarLista(chaves.clipes),
      ]);
      setErro("");
      setCriado(true);
    } catch {
      setErro("Não foi possível salvar o clipe neste navegador.");
    }
  }

  return (
    <>
      <button className="pill" onClick={abrir}>
        <Scissors size={17} /> Criar clipe
      </button>
      <dialog
        ref={dialogo}
        className="clip-dialog"
        aria-labelledby="criar-clipe-titulo"
      >
        <h2 id="criar-clipe-titulo">Criar clipe</h2>
        {criado ? (
          <>
            <p role="status">Clipe criado com sucesso!</p>
            <Link
              className="pill primary"
              to="/?secao=clipes&aba=meus"
              onClick={() => dialogo.current.close()}
            >
              Meus clipes
            </Link>
          </>
        ) : (
          <form className="clip-form" onSubmit={criar} noValidate>
            <img src={live.imagem} alt="Prévia ilustrativa da transmissão" />
            <p>Selecione um trecho simulado. Nenhum vídeo será recortado.</p>
            <label>
              Título
              <input
                value={titulo}
                onChange={(e) => setTitulo(e.target.value)}
                maxLength={100}
                required
              />
            </label>
            <label>
              Início (segundos)
              <input
                type="number"
                min="0"
                max="3595"
                value={inicio}
                onChange={(e) => setInicio(e.target.value)}
                required
              />
            </label>
            <label>
              Fim (segundos)
              <input
                type="number"
                min="5"
                max="3600"
                value={fim}
                onChange={(e) => setFim(e.target.value)}
                required
              />
            </label>
            {erro && (
              <p className="field-error" role="alert">
                {erro}
              </p>
            )}
            <button className="pill primary" type="submit">
              Publicar clipe
            </button>
          </form>
        )}
        <button className="pill" onClick={() => dialogo.current.close()}>
          Fechar
        </button>
      </dialog>
    </>
  );
}
