import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { IPokemon } from '../models/pokemon.model';
import { IStat } from '../models/stat.model';

@Injectable({
  providedIn: 'root',
})
export class PokemonService {
  private readonly URL_BASE = 'https://pokeapi.co/api/v2/pokemon';
  private nextUrl: string | null = `${this.URL_BASE}?limit=20&offset=0`;

  constructor(private http: HttpClient) {}

  getPokemons() {
    if (this.nextUrl) {
      return firstValueFrom(this.http.get<any>(this.nextUrl)).then(async (response) => {
        const pokemons: IPokemon[] = [];

        if (response) {
          const results = response.results;
          this.nextUrl = response.next;

          const promises = results.map((result: any) => firstValueFrom(this.http.get<any>(result.url)));
          const responses = await Promise.all(promises);

          responses.forEach((item) => {
            pokemons.push(this.processPokemon(item));
          });
        }

        return pokemons;
      });
    }

    return null;
  }

  getPokemon(id: number) {
    return firstValueFrom(this.http.get<any>(`${this.URL_BASE}/${id}`)).then((response) => this.processPokemon(response));
  }

  private processPokemon(data: any): IPokemon {
    const stats: IStat[] = (data.stats || []).map((item: any) => ({
      base_stat: item.base_stat,
      name: item.stat?.name ?? '',
    }));

    return {
      id: data.id,
      name: data.name,
      type1: data.types?.[0]?.type?.name ?? '',
      type2: data.types?.[1]?.type?.name,
      sprite: data.sprites?.front_default ?? '',
      height: data.height / 10,
      weight: data.weight / 10,
      abilities: (data.abilities || []).map((item: any) => item.ability?.name ?? ''),
      hiddenAbility: (data.abilities || []).find((item: any) => item.is_hidden)?.ability?.name,
      stats,
    };
  }
}
