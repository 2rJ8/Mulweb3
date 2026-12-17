import { Component, computed, inject, signal } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { Biblioteca } from "../../services/biblioteca";
import { Libro } from "../../models/libro";
@Component({
  selector: "app-crear",
  imports: [FormsModule],
  templateUrl: "./crear.html",
  styleUrl: "./crear.css",
})
export class Crear {
  private readonly biblio = inject(Biblioteca);
  readonly categorias = [
    "General",
    "Novela",
    "Teatro",
    "Fantasía",
    "Ensayo",
    "Ciencia Ficción",
  ] as const;
  readonly titulo = signal("");
  readonly autor = signal("");
  readonly paginas = signal<number | null>(null);
  readonly categoria = signal<string>("General");
  readonly mensaje = signal("");
  readonly esError = signal(false);
  readonly enviado = signal(false);
  readonly errorTitulo = computed(() => {
    if (!this.enviado()) {
      return "";
    }
    if (!this.titulo().trim()) {
      return "El título es obligatorio.";
    }
    return this.biblio.existeTitulo(this.titulo())
      ? "Ya existe un libro con ese título."
      : "";
  });
  readonly errorAutor = computed(() =>
    this.enviado() && !this.autor().trim() ? "El autor es obligatorio." : "",
  );
  readonly errorPaginas = computed(() => {
    const paginas = Number(this.paginas());
    return this.enviado() && (!Number.isInteger(paginas) || paginas < 1)
      ? "Introduce un número entero de páginas mayor que 0."
      : "";
  });

  guardarLibro(): void {
    const tituloLimpio = this.titulo().trim();
    const autorLimpio = this.autor().trim();
    const numPaginas = Number(this.paginas());
    this.enviado.set(true);
    if (this.errorTitulo() || this.errorAutor() || this.errorPaginas()) {
      this.esError.set(true);
      this.mensaje.set("Revisa los campos indicados.");
      return;
    }
    const libro = new Libro(
      tituloLimpio,
      autorLimpio,
      numPaginas,
      false,
      undefined,
      this.categoria(),
    );
    this.biblio.aniadirLibro(libro);
    this.esError.set(false);
    this.mensaje.set("Libro guardado correctamente.");
    this.titulo.set("");
    this.autor.set("");
    this.paginas.set(null);
    this.categoria.set("General");
    this.enviado.set(false);
  }
}
