import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-producto-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="producto-card">
      <p>{{ nombreProducto }}</p>
    </div>
  `,
  styles: `
    .producto-card {
      background-color: #f8f9fa;
      border: 1px solid #dee2e6;
      border-radius: 4px;
      padding: 10px 15px;
      min-width: 100px;
      text-align: center;
    }

    .producto-card p {
      margin: 0;
      color: #495057;
    }
  `
})
export class ProductoCardComponent {
  @Input() nombreProducto: string = '';
}
