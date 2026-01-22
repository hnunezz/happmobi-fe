import { NgClass } from '@angular/common';
import { Component, DestroyRef, inject, OnInit, output, signal } from '@angular/core';
import { ButtonComponent, IFilter } from '@core';
import { FiltersService } from '../../../../../../core/shared/services/filters.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { finalize, forkJoin } from 'rxjs';

@Component({
  selector: 'app-advanced-filters',
  imports: [ButtonComponent, NgClass],
  templateUrl: './advanced-filters.component.html',
  styleUrl: './advanced-filters.component.scss'
})
export class AdvancedFiltersComponent implements OnInit {
  private filtersService = inject(FiltersService);
  private destroyRef = inject(DestroyRef);

  close = output();
  searchChange = output<{ body: IFilter[]; engine: IFilter[]; seat: IFilter[] }>();

  bodys = signal<IFilter[]>([]);
  engines = signal<IFilter[]>([]);
  seats = signal<IFilter[]>([]);
  loading = signal(false);

  ngOnInit() {
    this.loadFilters();
  }

  clear() {
    this.bodys().forEach(type => type.active = false);
    this.engines().forEach(engine => engine.active = false);
    this.seats().forEach(seat => seat.active = false);
  }

  search() {
    this.searchChange.emit({
      body: this.bodys().filter(type => type.active),
      engine: this.engines().filter(engine => engine.active),
      seat: this.seats().filter(seat => seat.active)
    });

    this.close.emit();
  }

  private loadFilters() {
    this.loading.set(true);
    forkJoin([
      this.filtersService.getBodyTypes(),
      this.filtersService.getEngineTypes(),
      this.filtersService.getSeats()
    ]).pipe(
      takeUntilDestroyed(this.destroyRef),
      finalize(() => this.loading.set(false)))
      .subscribe(([bodyTypes, engines, seats]) => {
        this.bodys.set(bodyTypes);
        this.engines.set(engines);
        this.seats.set(seats);
      });
  }

}
