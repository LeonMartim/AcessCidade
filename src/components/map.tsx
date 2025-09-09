import type { Place } from "./places";

interface Props {
  place: Place;
}

function PlaceCard({ place }: Props) {
  return (
    <div className="card">
      <h2>{place.name}</h2>
      <p><strong>Categoria:</strong> {place.category}</p>
      <p><strong>Endereço:</strong> {place.address}</p>
      <p>⭐ {place.rating} ({place.reviews} avaliações)</p>
      <div>
        <strong>Recursos:</strong>
        {place.resources.map((r, i) => (
          <span key={i} className="tag">{r}</span>
        ))}
      </div>
      <button>Ver detalhes</button>
    </div>
  );
}

export default PlaceCard;
