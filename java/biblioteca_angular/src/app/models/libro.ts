export class Libro {
  id: string;
  titulo: string;
  autor: string;
  paginas: number;
  prestado: boolean;
  categoria: string;
  constructor(
    titulo: string,
    autor: string,
    paginas: number | string,
    prestado: boolean = false,
    id: string = crypto.randomUUID(),
    categoria: string = 'General',
  ) {
    this.id = id;
    this.titulo = titulo;
    this.autor = autor;
    this.paginas = Number(paginas);
    this.prestado = Boolean(prestado);
    this.categoria = categoria;
  }
  describir(): string {
    return `${this.titulo} fue escrito por ${this.autor} y tiene ${this.paginas} páginas.`;
  }
  marcarPrestado(): string {
    this.prestado = true;
    return `"${this.titulo}" está prestado.`;
  }
}
