const pokemonName = document.querySelector("#pokemon-name")
const findBtn = document.querySelector("#pokemon-find")
const pokemonSprite = document.querySelector("#pokemon-sprite")

async function pokemonData(){



try{
const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName.value.toLowerCase()}`)

if(!response.ok){
    throw new Error("Could not fetch api")
}

const pokeApi = await response.json()
pokemonSprite.style.display = "block"
pokemonSprite.src = pokeApi.sprites.front_default
console.log(pokeApi.sprites.front_default)
}

catch(error){
console.log(error)


}}