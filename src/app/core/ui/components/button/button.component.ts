import { Component, input, output } from '@angular/core';
import { ButtonColor, LabelSize } from './button-type';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-button',
  imports: [],
  templateUrl: './button.component.html',
  styleUrl: './button.component.scss',
})
export class ButtonComponent {
  label = input.required<string>();
  labelSize = input<LabelSize>('md');
  color = input<ButtonColor>('primary');

  onClick = output();

}
