import { createInterface, type Interface } from "readline";
import { getCommands } from "./commands.js";
import { PokeAPI } from "./poke_api.js";
import { Pokedex } from "./pokedex.js";

export type CLICommand = {
	name: string;
	description: string;
	callback: (state: State, ...args: string[]) => Promise<void>;
};

export type State = {
	commands: Record<string, CLICommand>;
	rl: Interface;
	pokeApi: PokeAPI;
	pokedex: Pokedex;
};

export function initState(): State {
	const rl = createInterface({
		input: process.stdin,
		output: process.stdout,
		prompt: "Pokedex > ",
	});

	return {
		commands: getCommands(),
		rl,
		pokeApi: new PokeAPI(),
		pokedex: new Pokedex(),
	};
}
