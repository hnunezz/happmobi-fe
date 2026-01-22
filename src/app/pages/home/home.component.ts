import { Component, computed, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CarsService, ICar, NavigationComponent } from '@core';
import { finalize } from 'rxjs';
import { FiltersComponent, LastReservationsComponent } from './components';

@Component({
  selector: 'app-home',
  imports: [LastReservationsComponent, FiltersComponent, NavigationComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  private carsService = inject(CarsService);
  private destroyRef = inject(DestroyRef);

  lastReservations = signal<ICar[]>([]);
  loading = signal<boolean>(false);
  search = signal('');

  searchLowerCase = computed(() => this.search().toLowerCase())
  filteredLastReservations = computed(() => {
    return this.lastReservations().filter(car => car.name.toLowerCase().includes(this.searchLowerCase()))
  })

  ngOnInit() {
    this.getLastReservations();
  }


  clearFilters() {
    this.search.set('');
  }

  private getLastReservations() {
    this.loading.set(true);

    this.carsService
      .getLastReservations()
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.loading.set(false))
      )
      .subscribe((cars) => {
        this.lastReservations.set(cars);
      });
  }
}
