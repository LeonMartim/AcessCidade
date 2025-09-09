export interface Place {
  id: number;
  name: string;
  category: string;
  address: string;
  rating: number;
  reviews: number;
  resources: string[];
}

export const places: Place[] = [
  {
    id: 1,
    name: "Hospital Albert Einstein",
    category: "Hospital",
    address: "Av. Albert Einstein, 627 - São Paulo - SP",
    rating: 4.8,
    reviews: 45,
    resources: ["Rampa", "Elevador", "Banheiro"]
  },
  {
    id: 2,
    name: "Parque Ibirapuera",
    category: "Parque",
    address: "Av. Pedro Álvares Cabral - São Paulo - SP",
    rating: 4.5,
    reviews: 312,
    resources: ["Rampa", "Banheiro"]
  },
  {
    id: 3,
    name: "Cesamar",
    category: "Parque",
    address: "nsbdkhjvsajdhav",
    rating: 2.5,
    reviews: 313,
    resources: ["Rampa", "Banheiro"]
  }
];