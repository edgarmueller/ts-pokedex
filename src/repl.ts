import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { State } from "./state.js";

export function cleanInput(input: string): string[] {
	return input
		.trim()
		.split(/\s+/)
		.filter((s) => s.length > 0)
		.map(s => s.toLowerCase());
}


export function startREPL(state: State) {
	state.rl.prompt();
	state.rl.on("line", async (line) => {
		const input = cleanInput(line);
		if (input.length === 0) {
			state.rl.prompt();
			return;
		}
		const commandName = input[0];
		const command = state.commands[commandName];
		if (command) {
			try {
				await command.callback(state, ...input.slice(1));
			} catch (error) {
				console.error(`Error executing command '${commandName}':`, error);
			}
		} else {
			console.log(`Unknown command: '${commandName}'. Type 'help' to see available commands.`);
		}
		state.rl.prompt();
	});
}
