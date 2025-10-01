import { Pokemon } from "./poke_api";

export class Pokedex {

  private pokedex: Record<string, Pokemon>;

  constructor() {
    this.pokedex = {};
  }

	addPokemon(pokemon: Pokemon): void {
    this.pokedex[pokemon.name] = pokemon;
  }

	inspectPokemon(pokemonName: string): void {
    const pokemon = this.pokedex[pokemonName];
    if (pokemon) {
      console.log(`Name: ${pokemon.name}`);
      console.log(`Height: ${pokemon.height}`);
      console.log(`Weight: ${pokemon.weight}`);
      console.log("Stats:");
      for (const [statName, statValue] of Object.entries(pokemon.stats)) {
        console.log(`  -${statName}: ${statValue}`);
      }
      console.log("Types:");
      pokemon.types.forEach((t) => console.log(`  - ${t}`));
    } else {
      console.log(`you have not caught that pokemon`);
    }
	}

  listPokemons(): void {
    console.log("Your Pokedex:");
    const pokemonNames = Object.keys(this.pokedex);
    if (pokemonNames.length === 0) {
      console.log("  (no caught Pokemon)");
    } else {
      pokemonNames.forEach((name) => console.log(`- ${name}`));
    }
  }
}