import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Data } from '../services/data';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [],
  templateUrl: './details.html',
  styleUrls: ['./details.scss'], 
})
export class Details implements OnInit {
  pokemonDetails: any = null;
  heroImage: string = '';

  constructor(private route: ActivatedRoute, private dataService: Data) {}

  ngOnInit() {
    const name = this.route.snapshot.paramMap.get('name');
    if (!name) return;

    this.dataService.getMoreData(name).subscribe((response: any) => {
      this.pokemonDetails = response;
      this.heroImage =
        this.pokemonDetails.sprites?.other?.home?.front_default ||
        this.pokemonDetails.sprites?.front_default;
    });
  }
}
