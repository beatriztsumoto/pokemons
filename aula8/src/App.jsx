import Card from './components/card'

function App() {
    const pokemons = [
{
    id: 1,
    nome: "Bulbasaur",
    tipo: ["Grama", "Venenoso"],
    imagem: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png"
},
{
    id: 4,
    nome: "Charmander",
    tipo: ["Fogo"],
    imagem: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/4.png"
},
{
    id: 7,
    nome: "Squirtle",
    tipo: ["Água"],
    imagem: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/7.png"
},
{
    id: 25,
    nome: "Pikachu",
    tipo: ["Elétrico"],
    imagem: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png"
},
{
    id: 150,
    nome: "Mewtwo",
    tipo: ["Psíquico"],
    imagem: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/150.png"
}
];

    return (
        <>
            {pokemons.map((pokemon) => (
                <Card
                    key={pokemon.id}
                    nome={pokemon.nome}
                    tipo={pokemon.tipo.join(', ')}
                    imagem={pokemon.imagem}
                />
            ))}
        </>
    );
}

export default App;
