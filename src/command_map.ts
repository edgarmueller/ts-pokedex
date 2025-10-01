import { PokemonClient } from "pokenode-ts";
import { State } from "./state";

export async function commandMap(state: State) {
	const nextLocations = await state.pokeApi.fetchNextLocations()
	for (const loc of nextLocations.locations) {
		console.log(loc)
	}
}