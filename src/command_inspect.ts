import { State } from "./state.js";

export async function commandInspect(state: State, ...args: string[]) {
	if (args.length !== 1) {
		console.log("Please provide a Pokémon name. Usage: inspect <pokemon-name>");
		return;
	}
	const pokemonName = args[0];
	state.pokedex.inspectPokemon(pokemonName);
}