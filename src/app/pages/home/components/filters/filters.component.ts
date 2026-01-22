import { Component, model, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AdvancedFiltersComponent } from './components/advanced-filters/advanced-filters.component';
import { IFilter } from '@core';

@Component({
  selector: 'app-filters',
  imports: [FormsModule, AdvancedFiltersComponent],
  templateUrl: './filters.component.html',
  styleUrl: './filters.component.scss'
})
export class FiltersComponent {
  search = model<string>('');
  advancedFiltersChange = output<{ body: IFilter[]; engine: IFilter[]; seat: IFilter[] }>();

  showAdvancedFilters = signal(false);
}
