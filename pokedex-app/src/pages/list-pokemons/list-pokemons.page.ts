import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { InfiniteScrollCustomEvent, LoadingController } from '@ionic/angular';
import { IonCol, IonContent, IonGrid, IonImg, IonInfiniteScroll, IonInfiniteScrollContent, IonRow, IonText } from '@ionic/angular/standalone';
import { NgFor, NgIf } from '@angular/common';
import { IPokemon } from '../../models/pokemon.model';
import { PokemonService } from '../../services/pokemons';

@Component({
  selector: 'app-list-pokemons',
  templateUrl: './list-pokemons.page.html',
  styleUrls: ['./list-pokemons.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    IonGrid,
    IonRow,
    IonCol,
    IonImg,
    IonText,
    NgFor,
    NgIf,
    IonInfiniteScroll,
    IonInfiniteScrollContent,
  ],
})
export class ListPokemonsPage {
  private pokemonService: PokemonService = inject(PokemonService);
  private loadingController: LoadingController = inject(LoadingController);
  private router = inject(Router);

  public pokemons: IPokemon[] = [];

  ionViewWillEnter() {
    this.morePokemon();
  }

  async morePokemon(event?: InfiniteScrollCustomEvent) {
    const promisePokemons = this.pokemonService.getPokemons();

    if (promisePokemons) {
      let loading: any;

      if (!event) {
        loading = await this.loadingController.create({
          message: 'Cargando...',
        });
        loading.present();
      }

      promisePokemons
        .then((pokemons: IPokemon[]) => {
          this.pokemons = this.pokemons.concat(pokemons);
        })
        .catch((error) => {
          console.error(error);
        })
        .finally(() => {
          loading?.dismiss();
          event?.target.complete();
        });
    } else {
      event?.target.complete();
    }
  }

  goToDetail(pokemon: IPokemon) {
    this.router.navigate(['detail-pokemons', pokemon.id]);
  }
}