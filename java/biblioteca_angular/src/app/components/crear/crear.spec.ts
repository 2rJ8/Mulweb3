import { ComponentFixture, TestBed } from "@angular/core/testing";
import { Crear } from "./crear";
import { provideRouter } from "@angular/router";
import { Biblioteca } from "../../services/biblioteca";
import { Libro } from "../../models/libro";

describe("Crear", () => {
  let component: Crear;
  let fixture: ComponentFixture<Crear>;
  let biblioteca: Biblioteca;

  beforeEach(async () => {
    window.sessionStorage.clear();
    await TestBed.configureTestingModule({
      imports: [Crear],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Crear);
    component = fixture.componentInstance;
    biblioteca = TestBed.inject(Biblioteca);
    await fixture.whenStable();
  });
  afterEach(() => {
    window.sessionStorage.clear();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("muestra el duplicado junto al título sin crear el libro", () => {
    biblioteca.setBiblioteca([new Libro("El Quijote", "Cervantes", 520)]);
    component.titulo.set(" el quijote ");
    component.autor.set("Otro autor");
    component.paginas.set(120);

    component.guardarLibro();
    fixture.detectChanges();

    expect(component.errorTitulo()).toBe("Ya existe un libro con ese título.");
    expect(component.errorAutor()).toBe("");
    expect(biblioteca.getBiblioteca()).toHaveLength(1);
    expect(
      fixture.nativeElement.querySelector("#titulo").classList.contains("is-invalid"),
    ).toBe(true);
    expect(
      fixture.nativeElement.querySelector("#autor").classList.contains("is-invalid"),
    ).toBe(false);
    expect(fixture.nativeElement.querySelector("#titulo + .invalid-feedback").textContent)
      .toContain("Ya existe un libro con ese título.");
  });

  it("muestra errores por campo y guarda la categoría elegida", () => {
    component.guardarLibro();

    expect(component.errorTitulo()).toBe("El título es obligatorio.");
    expect(component.errorAutor()).toBe("El autor es obligatorio.");
    expect(component.errorPaginas()).toBe(
      "Introduce un número entero de páginas mayor que 0.",
    );
    fixture.detectChanges();
    expect(
      fixture.nativeElement.querySelector("#titulo").classList.contains("is-invalid"),
    ).toBe(true);
    expect(
      fixture.nativeElement.querySelector("#autor").classList.contains("is-invalid"),
    ).toBe(true);
    expect(
      fixture.nativeElement.querySelector("#paginas").classList.contains("is-invalid"),
    ).toBe(true);

    component.titulo.set("Fundación");
    component.autor.set("Isaac Asimov");
    component.paginas.set(255);
    component.categoria.set("Ciencia Ficción");
    component.guardarLibro();

    expect(biblioteca.getBiblioteca().at(-1)?.categoria).toBe("Ciencia Ficción");
    expect(component.categoria()).toBe("General");
  });
});
