import { Component, input, output, signal } from '@angular/core';
import { ButtonComponent, ICar } from '@core';

@Component({
  selector: 'app-last-reservations',
  imports: [ButtonComponent],
  templateUrl: './last-reservations.component.html',
  styleUrl: './last-reservations.component.scss'
})
export class LastReservationsComponent {
  loading = input<boolean>();
  lastReservations = input.required<ICar[]>();
  clearFilters = output();
}
