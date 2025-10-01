import { PokemonClient } from "pokenode-ts";
import { State } from "./state";

export async function commandMapB(state: State) {
	const prevLocations = await state.pokeApi.fetchPrevLocations()
	for (const loc of prevLocations.locations) {
		console.log(loc)
	}
}