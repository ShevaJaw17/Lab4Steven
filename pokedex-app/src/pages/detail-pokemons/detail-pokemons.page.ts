import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { IonContent, IonImg } from '@ionic/angular/standalone';
import { PokemonService } from '../../services/pokemons';
import { IPokemon } from '../../models/pokemon.model';

@Component({
  selector: 'app-detail-pokemons',
  templateUrl: './detail-pokemons.page.html',
  styleUrls: ['./detail-pokemons.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    IonImg,
    CommonModule,
    FormsModule,
  ]

})
export class DetailPokemonsPage implements OnInit {
  public pokemon?: IPokemon;
  private pokemonService: PokemonService = inject(PokemonService);
  private route = inject(ActivatedRoute);

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.pokemonService.getPokemon(id).then((pokemon) => {
        this.pokemon = pokemon;
      });
    }
  }
}
