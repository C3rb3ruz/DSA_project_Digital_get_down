import { DecimalPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { afterNextRender, Component, computed, inject, signal } from '@angular/core';

interface AnimalExample {
  name: string;
  age: string;
  sex: string;
  color: string;
}

interface BreedCard {
  breed: string;
  animalType: string;
  adoptionCount: number;
  example: AnimalExample;
}

interface BreedsResponse {
  algorithm: 'merge' | 'quick';
  totalBreeds: number;
  breeds: BreedCard[];
}

@Component({
  imports: [DecimalPipe],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {
  private readonly http = inject(HttpClient);
  protected readonly breeds = signal<BreedCard[]>([]);
  protected readonly isLoading = signal(false);
  protected readonly error = signal('');
  protected readonly searchTerm = signal('');
  protected readonly activeSort = signal<'merge' | 'quick'>('merge');
  protected readonly filteredBreeds = computed(() => {
    const search = this.searchTerm().trim().toLowerCase();
    if (!search) {
      return this.breeds();
    }

    return this.breeds().filter((breed) =>
      `${breed.breed} ${breed.animalType} ${breed.example.name}`
        .toLowerCase()
        .includes(search),
    );
  });

  constructor() {
    afterNextRender(() => this.sortBreeds('merge'));
  }

  protected sortBreeds(algorithm: 'merge' | 'quick'): void {
    this.isLoading.set(true);
    this.error.set('');
    this.activeSort.set(algorithm);

    this.http
      .get<BreedsResponse>(`/api/breeds?sort=${algorithm}`)
      .subscribe({
        next: (response) => {
          this.breeds.set(response.breeds);
          this.isLoading.set(false);
        },
        error: () => {
          this.error.set(
            'Animal data could not be loaded. Make sure the Flask server is running.',
          );
          this.isLoading.set(false);
        },
      });
  }

  protected updateSearch(event: Event): void {
    if (event.target instanceof HTMLInputElement) {
      this.searchTerm.set(event.target.value);
    }
  }

  protected imageFor(animalType: string): string {
    const type = animalType.toLowerCase();
    if (type.includes('dog')) {
      return 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=800&q=80';
    }
    if (type.includes('cat')) {
      return 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80';
    }
    return 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&w=800&q=80';
  }
}
