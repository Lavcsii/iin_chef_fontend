import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { ChefService } from './services/chef';

@Component({
  selector: 'app-root',
  standalone: true,

  imports: [
    CommonModule,
    FormsModule
  ],

  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class AppComponent implements OnInit {

  chefs: any[] = [];

  searchText: string = '';

  constructor(private chefService: ChefService) { }

  ngOnInit(): void {

    this.chefService.getChefs().subscribe({
      next: (data: any) => {

        this.chefs = Object.keys(data || {}).map(key => ({
          id: key,
          ...data[key]
        }));

      },
      error: (err) => {
        console.log(err);
      }
    });

  }

  rentChef(id: string): void {

    this.chefService.rentChef(id).subscribe({

      next: () => {
        alert('Sikeres bérlés!');
      },

      error: () => {
        alert('Sikertelen bérlés!');
      }

    });

  }

  get filteredChefs() {

    return this.chefs.filter(c =>

      (c.name + c.cuisine)
        .toLowerCase()
        .includes(this.searchText.toLowerCase())

    );

  }

}