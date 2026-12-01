import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import L from "leaflet";
import "leaflet.markercluster";
import "leaflet/dist/leaflet.css";
import "leaflet.markercluster/dist/MarkerCluster.css";
import "leaflet.markercluster/dist/MarkerCluster.Default.css";
import "../styles/MapaIrl.css";
import { abreviar, lives } from "../data/lives";

const locais = [
  [10, "Tóquio", "Japão", 35.6595, 139.7005],
  [11, "Tóquio", "Japão", 35.6984, 139.7731],
  [12, "Seul", "Coreia do Sul", 37.5665, 126.978],
  [13, "Nova York", "Estados Unidos", 40.758, -73.9855],
  [14, "Rio de Janeiro", "Brasil", -22.9711, -43.1822],
  [15, "São Paulo", "Brasil", -23.5614, -46.656],
  [16, "Londres", "Reino Unido", 51.5074, -0.1278],
  [17, "Paris", "França", 48.8584, 2.2945],
  [18, "Florianópolis", "Brasil", -27.5954, -48.548],
  [19, "Sydney", "Austrália", -33.8568, 151.2153],
  [20, "Cidade do Cabo", "África do Sul", -33.9249, 18.4241],
  [21, "Dubai", "Emirados Árabes Unidos", 25.2048, 55.2708],

  [5, "São Paulo", "Brasil", -23.55, -46.63],
  [2, "Rio de Janeiro", "Brasil", -22.91, -43.17],
  [6, "Colônia", "Alemanha", 50.94, 6.96],
  [1, "Seul", "Coreia do Sul", 37.56, 126.98],
  [3, "São Francisco", "Estados Unidos", 37.77, -122.42],
  [4, "Tóquio", "Japão", 35.68, 139.69],
  [7, "Londres", "Reino Unido", 51.51, -0.13],
  [8, "Sydney", "Austrália", -33.87, 151.21],
  [9, "Cidade do Cabo", "África do Sul", -33.92, 18.42],
].flatMap(([id, cidade, pais, lat, lng]) => {
  const live = lives.find((item) => item.id === id);
  return live?.categoria === "IRL" ? [{ ...live, cidade, pais, lat, lng }] : [];
});
const chave = "youtubeLive_irlFilters";
function lerFiltros() {
  try {
    return JSON.parse(localStorage.getItem(chave)) || {};
  } catch {
    return {};
  }
}
const normalizar = (texto) =>
  texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

export default function MapaIrl() {
  const [filtros, setFiltros] = useState(lerFiltros);
  const [selecionado, setSelecionado] = useState(null);
  const [falha, setFalha] = useState(false);
  const elemento = useRef(null);
  const mapa = useRef(null);
  const grupo = useRef(null);
  const busca = filtros.busca || "";
  const pais = filtros.pais || "";
  const visiveis = locais.filter(
    (live) =>
      (!pais || live.pais === pais) &&
      normalizar(
        `${live.cidade} ${live.pais} ${live.canal} ${live.titulo}`,
      ).includes(normalizar(busca)),
  );
  const atual = visiveis.find((live) => live.id === selecionado);
  function alterar(campo, valor) {
    setFiltros((anterior) => ({ ...anterior, [campo]: valor }));
    setSelecionado(null);
  }
  useEffect(() => {
    try {
      localStorage.setItem(chave, JSON.stringify(filtros));
    } catch {
      /* armazenamento indisponível */
    }
  }, [filtros]);
  useEffect(() => {
    const instancia = L.map(elemento.current, {
      minZoom: 2,
      maxZoom: 12,
      scrollWheelZoom: false,
    }).setView([15, 0], 2);
    mapa.current = instancia;
    const tiles = L.tileLayer(
      "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
      {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 12,
      },
    ).addTo(instancia);
    tiles.on("tileerror", () => setFalha(true));
    tiles.on("tileload", () => setFalha(false));
    grupo.current = L.markerClusterGroup({
      showCoverageOnHover: false,
      maxClusterRadius: 45,
    }).addTo(instancia);
    const observer = new ResizeObserver(() => instancia.invalidateSize());
    observer.observe(elemento.current);
    return () => {
      observer.disconnect();
      instancia.remove();
      mapa.current = null;
      grupo.current = null;
    };
  }, []);
  useEffect(() => {
    const camada = grupo.current;
    if (!camada) return;
    camada.clearLayers();
    for (const live of locais.filter(
      (item) =>
        (!pais || item.pais === pais) &&
        normalizar(
          `${item.cidade} ${item.pais} ${item.canal} ${item.titulo}`,
        ).includes(normalizar(busca)),
    )) {
      const marcador = L.marker([live.lat, live.lng], {
        title: `${live.cidade}: ${live.canal}`,
        alt: `Live em ${live.cidade}`,
        icon: L.divIcon({
          className: "irl-pin",
          html: "<span>●</span>",
          iconSize: [32, 32],
          iconAnchor: [16, 16],
        }),
      });
      marcador.on("click", () => setSelecionado(live.id));
      camada.addLayer(marcador);
    }
  }, [pais, busca]);
  function focar(live) {
    setSelecionado(live.id);
    mapa.current?.setView([live.lat, live.lng], 5);
  }
  return (
    <section className="feature-page" aria-labelledby="mapa-titulo">
      <header className="feature-heading">
        <h1 id="mapa-titulo">Mapa IRL</h1>
        <p>
          Explore transmissões pelo mundo. Localizações aproximadas e fictícias
          para demonstração.
        </p>
      </header>
      <div className="irl-filtros">
        <label className="feature-select">
          Buscar
          <input
            value={busca}
            onChange={(e) => alterar("busca", e.target.value)}
            placeholder="Cidade, canal ou transmissão"
          />
        </label>
        <label className="feature-select">
          País
          <select
            value={pais}
            onChange={(e) => alterar("pais", e.target.value)}
          >
            <option value="">Todos</option>
            {[...new Set(locais.map((l) => l.pais))].sort().map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </label>
        <button
          className="pill"
          type="button"
          onClick={() => {
            setFiltros({});
            setSelecionado(null);
            mapa.current?.setView([15, 0], 2);
          }}
        >
          Limpar filtros
        </button>
      </div>
      <p role="status">{visiveis.length} transmissões encontradas</p>
      <div className="feature-map-layout">
        <div className="irl-mapa-area">
          <div
            ref={elemento}
            className="irl-mapa"
            aria-label="Mapa mundial de transmissões"
          />
          <button
            type="button"
            className="pill"
            onClick={() => mapa.current?.setView([15, 0], 2)}
          >
            Visão mundial
          </button>
          {falha && (
            <p role="status">Mapa indisponível. Use a lista de transmissões.</p>
          )}
          <p className="irl-nota">
            A localização real do usuário não é coletada. O mapa utiliza imagens
            externas do OpenStreetMap.
          </p>
        </div>
        <div className="irl-lista">
          {atual && (
            <article className="feature-card">
              <div className="live-card-image">
                <img src={atual.imagem} alt="" />
              </div>
              <h2>{atual.titulo}</h2>
              <p>
                {atual.canal} · {atual.cidade}, {atual.pais}
              </p>
              <p>{abreviar(atual.espectadores)} assistindo</p>
              <Link className="pill primary" to={`/live/${atual.id}`}>
                Assistir agora
              </Link>
              <button
                type="button"
                className="pill"
                onClick={() => setSelecionado(null)}
              >
                Fechar prévia
              </button>
            </article>
          )}
          <h2>Transmissões no mapa</h2>
          {!visiveis.length && (
            <p>Nenhuma transmissão corresponde aos filtros.</p>
          )}
          {visiveis.map((live) => (
            <button
              type="button"
              className="irl-item"
              key={live.id}
              aria-pressed={selecionado === live.id}
              onClick={() => focar(live)}
            >
              <img src={live.imagem} alt="" loading="lazy" />
              <span>
                <strong>{live.canal}</strong>
                <span>
                  {live.cidade}, {live.pais}
                </span>
                <span>
                  {live.categoria} · {abreviar(live.espectadores)} assistindo
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
