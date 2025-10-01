import { State } from "./state.js";

export async function commandCatch(state: State, ...args: string[]) {
	if (args.length !== 1) {
		console.log("Please provide a Pokémon name. Usage: catch <pokemon-name>");
		return;
	}
	const pokemonName = args[0];
	try {
		const pokemon = await state.pokeApi.fetchPokemon(pokemonName)
		console.log(`Throwing a Pokeball at ${pokemonName}...`);
		// Higher base experience means lower catch chance, see https://pwo-wiki.info/index.php/Base_Experience
		// max level Pokemon have 255 base experience
		const catchChange = Math.random() * (255 + 1 - pokemon.baseExperience) / 255
		const neededChance = Math.min(0.99, Math.random() + 0.2); // add a little randomness to the needed chance
		console.debug(`Base experience: ${pokemon.baseExperience}, Catch chance: ${(catchChange * 100).toFixed(2)}%`, `Needed chance: ${(neededChance * 100).toFixed(2)}%`);
		if (catchChange > neededChance) {
			console.log(`${pokemonName} was caught!`);
			state.pokedex.addPokemon(pokemon);
		} else {
			console.log(`${pokemonName} escaped!`);
		}
	} catch (err) {
		const e = err as Error;
		console.log(`Error: ${e.message}`);
	}
}