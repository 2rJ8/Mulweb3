import { TestBed } from "@angular/core/testing";
import { Biblioteca } from "./biblioteca";
import { Libro } from "../models/libro";
describe("Biblioteca", () => {
  let service: Biblioteca;
  beforeEach(() => {
    window.sessionStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(Biblioteca);
  });
  afterEach(() => {
    window.sessionStorage.clear();
  });
  it("debería inicializarse con los 3 libros de prueba", () => {
    expect(service.getBiblioteca().length).toBe(3);
  });
  it("debería añadir un libro y guardarlo en sessionStorage", () => {
    const nuevo = new Libro("Dune", "Frank Herbert", 412);
    service.aniadirLibro(nuevo);
    expect(service.getBiblioteca().length).toBe(4);
    expect(window.sessionStorage.getItem("biblioteca")).toContain("Dune");
  });
  it("debería obtener un libro por id y actualizarlo de forma persistente", () => {
    const libro = new Libro("Dune", "Frank Herbert", 412);
    service.setBiblioteca([libro]);

    expect(service.obtenerPorId(libro.id)).toEqual(libro);
    expect(service.obtenerPorId("inexistente")).toBeUndefined();
    expect(
      service.actualizarLibro(libro.id, {
        titulo: "Dune editado",
        autor: "Frank Herbert revisado",
        paginas: 420,
        categoria: "Ciencia ficción",
      }),
    ).toBe(true);
    expect(service.obtenerPorId(libro.id)?.titulo).toBe("Dune editado");
    expect(service.obtenerPorId(libro.id)?.autor).toBe("Frank Herbert revisado");
    expect(service.obtenerPorId(libro.id)?.paginas).toBe(420);
    expect(service.obtenerPorId(libro.id)?.categoria).toBe("Ciencia ficción");
    const libroGuardado = JSON.parse(window.sessionStorage.getItem("biblioteca")!)[0];
    expect(libroGuardado).toMatchObject({
      titulo: "Dune editado",
      autor: "Frank Herbert revisado",
      paginas: 420,
      categoria: "Ciencia ficción",
    });
    expect(service.actualizarLibro("inexistente", { titulo: "Otro" })).toBe(false);
  });
  it("debería detectar títulos duplicados ignorando mayúsculas y espacios", () => {
    const libro = new Libro(" El Quijote ", "Cervantes", 520);
    service.setBiblioteca([libro]);

    expect(service.existeTitulo("el quijote")).toBe(true);
    expect(service.existeTitulo(" EL QUIJOTE ", libro.id)).toBe(false);
    expect(service.existeTitulo("")).toBe(false);
  });
  it("debería borrar solo el libro indicado por id", () => {
    const lib1 = new Libro("a", "a", 1);
    const lib2 = new Libro("Mismo título", "b", 2);
    const lib3 = new Libro("Mismo título", "c", 3);
    service.setBiblioteca([lib1, lib2, lib3]);
    service.borrarLibro(lib2.id);
    expect(service.getBiblioteca()).toEqual([lib1, lib3]);
    expect(JSON.parse(window.sessionStorage.getItem("biblioteca")!)).toHaveLength(2);
  });
  it("debería alternar el préstamo de forma inmutable y persistirlo", () => {
    const libro = new Libro("Dune", "Frank Herbert", 412);
    service.setBiblioteca([libro]);
    const librosAnteriores = service.getBiblioteca();

    service.alternarPrestado(libro.id);

    expect(service.getBiblioteca()).not.toBe(librosAnteriores);
    expect(service.getBiblioteca()[0]).not.toBe(libro);
    expect(service.getBiblioteca()[0].prestado).toBe(true);
    expect(JSON.parse(window.sessionStorage.getItem("biblioteca")!)[0].prestado).toBe(true);

    service.alternarPrestado(libro.id);

    expect(service.getBiblioteca()[0].prestado).toBe(false);
    expect(JSON.parse(window.sessionStorage.getItem("biblioteca")!)[0].prestado).toBe(false);
  });
});
