import { Component, computed, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CarsService, ICar, IFilter, NavigationComponent } from '@core';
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
  advancedFilters = signal<{ body: IFilter[]; engine: IFilter[]; seat: IFilter[] } | null>(null);

  filteredLastReservations = computed(() => {
    const selectedBodys = this.advancedFilters()?.body ?? [];
    const selectedEngines = this.advancedFilters()?.engine ?? [];
    const selectedSeats = this.advancedFilters()?.seat ?? [];

    return this.lastReservations().filter((car) => {
      const search =
        this.search().toLowerCase().length === 0 || car.name.toLowerCase().includes(this.search().toLowerCase());

      const body =
        selectedBodys.length === 0 ||
        selectedBodys.some((f) => car.type.toLowerCase() === f.value.toLowerCase());

      const engine =
        selectedEngines.length === 0 ||
        selectedEngines.some((f) => car.engine.toLowerCase() === f.value.toLowerCase());

      const seat =
        selectedSeats.length === 0 ||
        selectedSeats.some((f) => Number(car.size) === Number(f.value));

      return search && body && engine && seat;
    });
  });

  ngOnInit() {
    this.getLastReservations();
  }

  setAdvancedFilters(filters: { body: IFilter[]; engine: IFilter[]; seat: IFilter[] }) {
    this.advancedFilters.set(filters);
  }


  clearFilters() {
    this.search.set('');
    this.advancedFilters.set(null);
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
