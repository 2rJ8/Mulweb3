import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Biblioteca } from '../../services/biblioteca';
@Component({
  selector: 'app-inicio',
  imports: [RouterLink],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
})
export class Inicio {
  private readonly biblio = inject(Biblioteca);
  readonly totalLibros = computed(() => this.biblio.libros().length);
  readonly disponibles = computed(
    () => this.biblio.libros().filter((libro) => !libro.prestado).length,
  );
  readonly prestados = computed(
    () => this.biblio.libros().filter((libro) => libro.prestado).length,
  );
}
