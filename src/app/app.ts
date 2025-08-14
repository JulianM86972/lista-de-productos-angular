import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductoCardComponent } from './producto-card/producto-card';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, ProductoCardComponent],
  template: `
    <div class="container">
      <h1>{{ titulo | uppercase }}</h1>
      <p>Fecha actual: {{ fechaActual | date:'fullDate' }}</p>
      
      <button (click)="toggleLista()">
        {{ mostrarLista ? 'Ocultar lista' : 'Mostrar lista' }}
      </button>
      
      <div *ngIf="mostrarLista" class="lista-container">
        <div class="agregar-producto">
          <input 
            type="text" 
            [(ngModel)]="nuevoProducto" 
            placeholder="Escribe un nuevo producto"
          >
          <button (click)="agregarProducto()">Agregar</button>
        </div>
        
        <div class="productos">
          <app-producto-card 
            *ngFor="let producto of productos" 
            [nombreProducto]="producto"
          ></app-producto-card>
        </div>
      </div>
    </div>
  `,
  styles: `
    .container {
      font-family: Arial, sans-serif;
      max-width: 800px;
      margin: 0 auto;
      padding: 20px;
    }

    h1 {
      color: #2c3e50;
    }

    button {
      background-color: #3498db;
      color: white;
      border: none;
      padding: 10px 15px;
      margin: 10px 0;
      border-radius: 4px;
      cursor: pointer;
    }

    button:hover {
      background-color: #2980b9;
    }

    .agregar-producto {
      margin: 20px 0;
    }

    input {
      padding: 8px;
      margin-right: 10px;
      width: 300px;
    }

    .productos {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }
  `
})
export class AppComponent {
  titulo = 'Lista de Productos';
  fechaActual = new Date();
  mostrarLista = true;
  nuevoProducto = '';
  productos: string[] = ['Manzana', 'Banano', 'Naranja', 'Pera'];
  
  toggleLista() {
    this.mostrarLista = !this.mostrarLista;
  }
  
  agregarProducto() {
    if (this.nuevoProducto.trim()) {
      this.productos.push(this.nuevoProducto);
      this.nuevoProducto = '';
    }
  }
}
