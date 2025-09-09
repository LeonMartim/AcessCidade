import { useState } from "react";
import PlaceCard from "./components/map";
import { places } from "./components/places";

function App() {
  const [filter, setFilter] = useState("Todas");
  const [busca, setBusca] = useState("");

  const categories = ["Todas", "Hospitais", "Farmácias", "Restaurantes", "Parques"];

  // Filtra pelo filtro de categoria e pelo texto da busca
  const filteredPlaces = places
    .filter((p) => filter === "Todas" || p.category === filter)
    .filter((p) =>
      p.name.toLowerCase().includes(busca.toLowerCase()) ||
      p.address.toLowerCase().includes(busca.toLowerCase())
    );

  return (
    <div>
      <h1>Olá, seja bem vindo(a)!</h1>

      {/* Input de busca controlado */}
      <input
        type="text"
        placeholder="Buscar por nome ou endereço"
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
      />

      {/* Botões de categorias */}
      <div className="categories">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            style={{
              fontWeight: filter === c ? "bold" : "normal",
            }}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Cards filtrados */}
      <div className="cards">
        {filteredPlaces.map((p) => (
          <PlaceCard key={p.id} place={p} />
        ))}
      </div>
    </div>
  );
}


export default App
