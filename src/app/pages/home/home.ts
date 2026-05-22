import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChefService } from '../../services/chef';
import { Chef } from '../../models/chef';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent implements OnInit {

  chefs: Chef[] = [];
  filteredChefs: Chef[] = [];

  search = '';

  successMessage = '';
  errorMessage = '';

  constructor(private chefService: ChefService) {}

  ngOnInit(): void {
    this.loadChefs();
  }

  loadChefs() {
    this.chefService.getChefs().subscribe({
      next: (data) => {
        this.chefs = data;
        this.filteredChefs = data;
      },
      error: () => {
        this.errorMessage = 'Hiba történt az adatok betöltésekor!';
      }
    });
  }

  onSearch() {
    const value = this.search.toLowerCase();

    this.filteredChefs = this.chefs.filter(c =>
      c.name.toLowerCase().includes(value) ||
      c.cuisine.toLowerCase().includes(value)
    );
  }

  rentChef(id: string | undefined) {

    if (!id) return;

    this.chefService.rentChef(id).subscribe({
      next: () => {
        this.successMessage = 'Sikeres foglalás!';
        this.errorMessage = '';

        setTimeout(() => {
          this.successMessage = '';
        }, 3000);
      },
      error: () => {
        this.errorMessage = 'Sikertelen foglalás!';
        this.successMessage = '';
      }
    });
  }
}