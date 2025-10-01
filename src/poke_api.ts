import { LocationClient, PokemonClient } from "pokenode-ts";
import toFriendlyError from "./errors.js";

const LOCATION_PAGE_SIZE = 20;

export class PokeAPI {
  private locationClient: LocationClient;
  private pokemonClient: PokemonClient;
	private offset: number;

  constructor() {
		this.locationClient = new LocationClient();
    this.pokemonClient = new PokemonClient();
		this.offset = 0
	}

  async fetchNextLocations(): Promise<ShallowLocations> {
		const locations = this.fetchLocations(this.offset)
		this.offset += LOCATION_PAGE_SIZE
		return locations
  }

  async fetchPrevLocations(): Promise<ShallowLocations> {
		this.offset = Math.max(0, this.offset - 2 * LOCATION_PAGE_SIZE)
		return this.fetchNextLocations()
  }

  private async fetchLocations(offset: number): Promise<ShallowLocations> {
    const locations = await this.locationClient.listLocationAreas(offset, LOCATION_PAGE_SIZE);
		return {
			locations: locations.results.map(loc => loc.name)
		}
  }

  async fetchPokemon(pokemonName: string): Promise<Pokemon> {
    try {
      const pokemon = await this.pokemonClient.getPokemonByName(pokemonName);
      return {
        name: pokemon.name,
        baseExperience: pokemon.base_experience,
        height: pokemon.height,
        weight: pokemon.weight,
        stats: pokemon.stats.reduce((acc, stat) => {
          acc[stat.stat.name] = stat.base_stat;
          return acc;
        }, {} as Record<string, number>),
        types: pokemon.types.map(type => type.type.name),
      };
    } catch (err) {
      throw toFriendlyError(err, `Pokémon "${pokemonName}"`);
    }
  }

  async fetchLocation(locationName: string): Promise<Location> {
    try {
      const location = await this.locationClient.getLocationAreaByName(locationName);
      return {
        name: location.name,
        foundPokemon: location.pokemon_encounters.map((pe) => pe.pokemon.name),
      };
    } catch (err) {
      throw toFriendlyError(err, `Location "${locationName}"`);
    }
  }
}

export type ShallowLocations = {
  locations: string[];
};

export type Location = {
  name: string
  foundPokemon: string[]
};

export type Pokemon = {
  name: string
  baseExperience: number
  height: number
  weight: number
  stats: Record<string, number>
  types: string[]
}