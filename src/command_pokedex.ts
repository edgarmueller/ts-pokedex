import { State } from "./state.js";

export async function commandPokedex(state: State) {
	state.pokedex.listPokemons();
}