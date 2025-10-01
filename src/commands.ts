import { commandCatch } from "./command_catch.js";
import { commandExit } from "./command_exit.js";
import { commandExplore } from "./command_explore.js";
import { commandHelp } from "./command_help.js";
import { commandInspect } from "./command_inspect.js";
import { commandMap } from "./command_map.js";
import { commandMapB } from "./command_mapb.js";
import { commandPokedex } from "./command_pokedex.js";

export function getCommands() {
	const commands = {
		exit: {
			name: "exit",
			description: "Exits the pokedex",
			callback: commandExit,
		},
		help: {
			name: "help",
			description: "Displays a help message",
			callback: commandHelp,
		},
		map: {
			name: "map",
			description: "Displays the next 20 locations of the Pokemon world",
			callback: commandMap
		},
		mapb: {
			name: "mapb",
			description: "Displays the previous 20 locations of the Pokemon world",
			callback: commandMapB
		},
		explore: {
			name: "explore",
			description: "Explore a location to see which Pokemon can be found there",
			callback: commandExplore
		},
		catch: {
			name: "catch",
			description: "Catch a Pokemon to see where it can be found",
			callback: commandCatch
		},
		inspect: {
			name: "inspect",
			description: "Inspect a caught Pokemon to see its details",
			callback: commandInspect
		},
		pokedex: {
			name: "pokedex",
			description: "List all caught Pokemon",
			callback: commandPokedex
		}
	}
	return commands;
}