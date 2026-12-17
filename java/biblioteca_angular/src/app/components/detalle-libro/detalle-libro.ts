import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Libro } from '../../models/libro';
import { Biblioteca } from '../../services/biblioteca';

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-detalle-libro',
  styleUrl: './detalle-libro.css',
  templateUrl: './detalle-libro.html',
})
export class DetalleLibro {
  private readonly biblioteca = inject(Biblioteca);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly libro = signal<Libro | undefined>(undefined);
  readonly modoEdicion = signal(false);
  readonly titulo = signal('');
  readonly autor = signal('');
  readonly paginas = signal<number | null>(null);
  readonly categoria = signal('');
  readonly mensajeError = signal('');
  readonly enviado = signal(false);
  readonly errorTitulo = computed(() => {
    if (!this.enviado()) {
      return '';
    }
    if (!this.titulo().trim()) {
      return 'El título es obligatorio.';
    }
    return this.biblioteca.existeTitulo(this.titulo(), this.libro()?.id)
      ? 'Ya existe un libro con ese título.'
      : '';
  });
  readonly errorAutor = computed(() =>
    this.enviado() && !this.autor().trim() ? 'El autor es obligatorio.' : '',
  );
  readonly errorPaginas = computed(() => {
    const paginas = Number(this.paginas());
    return this.enviado() && (!Number.isInteger(paginas) || paginas < 1)
      ? 'Introduce un número entero de páginas mayor que 0.'
      : '';
  });

  constructor() {
    this.route.paramMap.pipe(takeUntilDestroyed()).subscribe((params) => {
      this.libro.set(
        this.biblioteca.obtenerPorId(params.get('id') ?? ''),
      );
      this.modoEdicion.set(false);
      this.mensajeError.set('');
      this.enviado.set(false);
    });
  }

  editarLibro(): void {
    const libro = this.libro();
    if (!libro) {
      return;
    }
    this.titulo.set(libro.titulo);
    this.autor.set(libro.autor);
    this.paginas.set(libro.paginas);
    this.categoria.set(libro.categoria);
    this.mensajeError.set('');
    this.enviado.set(false);
    this.modoEdicion.set(true);
  }

  guardarCambios(): void {
    const libro = this.libro();
    const titulo = this.titulo().trim();
    const autor = this.autor().trim();
    const paginas = Number(this.paginas());
    if (!libro) {
      return;
    }
    this.enviado.set(true);
    if (this.errorTitulo() || this.errorAutor() || this.errorPaginas()) {
      this.mensajeError.set('Revisa los campos indicados.');
      return;
    }

    const actualizado = this.biblioteca.actualizarLibro(libro.id, {
      titulo,
      autor,
      paginas,
      categoria: this.categoria().trim() || 'General',
    });
    if (!actualizado) {
      this.libro.set(undefined);
      this.modoEdicion.set(false);
      return;
    }

    this.libro.set(this.biblioteca.obtenerPorId(libro.id));
    this.modoEdicion.set(false);
    this.mensajeError.set('');
    this.enviado.set(false);
  }

  cancelarEdicion(): void {
    this.modoEdicion.set(false);
    this.mensajeError.set('');
    this.enviado.set(false);
  }

  alternarPrestamo(): void {
    const libro = this.libro();
    if (!libro) {
      return;
    }
    this.biblioteca.alternarPrestado(libro.id);
    this.libro.set(this.biblioteca.obtenerPorId(libro.id));
  }

  eliminarLibro(): void {
    const libro = this.libro();
    if (!libro || !window.confirm(`¿Seguro que quieres eliminar "${libro.titulo}"?`)) {
      return;
    }
    this.biblioteca.borrarLibro(libro.id);
    this.router.navigate(['/consultar']);
  }
}
