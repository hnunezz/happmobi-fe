import { Component, model, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AdvancedFiltersComponent } from './components/advanced-filters/advanced-filters.component';

@Component({
  selector: 'app-filters',
  imports: [FormsModule, AdvancedFiltersComponent],
  templateUrl: './filters.component.html',
  styleUrl: './filters.component.scss'
})
export class FiltersComponent {
  search = model<string>('');

  showAdvancedFilters = signal(false);
}
