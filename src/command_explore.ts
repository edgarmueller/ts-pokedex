import { State } from "./state.js";

export async function commandExplore(state: State, ...args: string[]) {
	if (args.length !== 1) {
		console.log("Please provide a location name. Usage: explore <location-name>");
		return;
	}
	const locationName = args[0];
	console.log(`Exploring ${locationName}...`);
	try {
		const location = await state.pokeApi.fetchLocation(locationName);
		console.log("Found Pokemon:");
		location.foundPokemon.forEach((p) => console.log(`- ${p}`));
	} catch (err) {
		const e = err as Error;
		console.log(`Error: ${e.message}`);
	}
}