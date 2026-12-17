import { Service, signal } from '@angular/core';
import { Libro } from '../models/libro';
@Service()
export class Biblioteca {
  private readonly claveStorage = 'biblioteca';
  private readonly _libros = signal<Libro[]>([]);
  // Señal de solo lectura para que los componentes puedan leerla reactivamente
  readonly libros = this._libros.asReadonly();
  constructor() {
    if (!this.cargarDeStorage()) {
      this.aniadirLibro(new Libro('El Quijote', 'Cervantes', 520));
      this.aniadirLibro(new Libro('La Celestina', 'Fernando de Rojas', 200));
      this.aniadirLibro(new Libro('El señor de los Anillos', 'JRR Tolkien', 1200));
    }
  }
  getBiblioteca(): Libro[] {
    return this._libros();
  }
  obtenerPorId(id: string): Libro | undefined {
    return this._libros().find((libro) => libro.id === id);
  }
  existeTitulo(titulo: string, excluirId?: string): boolean {
    const tituloNormalizado = titulo.trim().toLowerCase();
    if (!tituloNormalizado) {
      return false;
    }
    return this._libros().some(
      (libro) =>
        libro.id !== excluirId &&
        libro.titulo.trim().toLowerCase() === tituloNormalizado,
    );
  }
  setBiblioteca(biblioteca: Libro[]): void {
    this._libros.set(biblioteca);
    this.guardarEnStorage();
  }
  actualizarLibro(
    id: string,
    cambios: Partial<
      Pick<Libro, "titulo" | "autor" | "paginas" | "prestado" | "categoria">
    >,
  ): boolean {
    const libroActual = this.obtenerPorId(id);
    if (!libroActual) {
      return false;
    }

    this._libros.update((libros) =>
      libros.map((libro) =>
        libro.id === id
          ? new Libro(
              cambios.titulo ?? libro.titulo,
              cambios.autor ?? libro.autor,
              cambios.paginas ?? libro.paginas,
              cambios.prestado ?? libro.prestado,
              libro.id,
              cambios.categoria ?? libro.categoria,
            )
          : libro,
      ),
    );
    this.guardarEnStorage();
    return true;
  }
  aniadirLibro(libro: Libro): void {
    this._libros.update((actual) => [...actual, libro]);
    this.guardarEnStorage();
  }
  alternarPrestado(id: string): void {
    this._libros.update((actual) =>
      actual.map((libro) =>
        libro.id === id
          ? new Libro(
              libro.titulo,
              libro.autor,
              libro.paginas,
              !libro.prestado,
              libro.id,
              libro.categoria,
            )
          : libro,
      ),
    );
    this.guardarEnStorage();
  }
  borrarLibro(id: string): void {
    this._libros.update((actual) => actual.filter((libro) => libro.id !== id));
    this.guardarEnStorage();
  }
  cargarDeStorage(): boolean {
    const datosGuardados = window.sessionStorage.getItem(this.claveStorage);
    if (!datosGuardados) {
      return false;
    }
    try {
      const lista = JSON.parse(datosGuardados) as Libro[];
      if (!Array.isArray(lista)) {
        return false;
      }
      const librosCargados = lista.map(
        (item) =>
          new Libro(item.titulo, item.autor, item.paginas, item.prestado, item.id, item.categoria),
      );
      this._libros.set(librosCargados);
      return true;
    } catch {
      return false;
    }
  }
  private guardarEnStorage(): void {
    window.sessionStorage.setItem(this.claveStorage, JSON.stringify(this._libros()));
  }
}
