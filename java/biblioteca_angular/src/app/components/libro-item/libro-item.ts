import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Libro } from '../../models/libro';

@Component({
  imports: [RouterLink],
  selector: 'app-libro-item',
  styleUrl: './libro-item.css',
  templateUrl: './libro-item.html',
})
export class LibroItem {
  readonly libro = input.required<Libro>();
  readonly togglePrestado = output<Libro>();
  readonly eliminar = output<Libro>();

  alternarPrestamo(): void {
    this.togglePrestado.emit(this.libro());
  }

  eliminarLibro(): void {
    this.eliminar.emit(this.libro());
  }
}
