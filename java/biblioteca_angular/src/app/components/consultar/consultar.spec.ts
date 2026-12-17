import { ComponentFixture, TestBed } from "@angular/core/testing";
import { Consultar } from "./consultar";
import { provideRouter, Router } from "@angular/router";
import { RouterTestingHarness } from "@angular/router/testing";
import { Biblioteca } from "../../services/biblioteca";
import { Libro } from "../../models/libro";

describe("Consultar", () => {
  let component: Consultar;
  let fixture: ComponentFixture<Consultar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Consultar],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Consultar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});

describe("Consultar filtros URL", () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Consultar],
      providers: [provideRouter([{ path: "consultar", component: Consultar }])],
    }).compileComponents();
  });

  it("combina autor, título y estado leyendo la URL", async () => {
    const biblioteca = TestBed.inject(Biblioteca);
    const disponible = new Libro("Don Quijote", "Cervantes", 300);
    const prestado = new Libro("Don Quijote de la Mancha", "Cervantes", 400, true);
    biblioteca.setBiblioteca([disponible, prestado]);

    const harness = await RouterTestingHarness.create();
    const component = await harness.navigateByUrl(
      "/consultar?autor=Cervantes&titulo=Quijote&estado=disponible",
      Consultar,
    );

    expect(component.librosFiltrados().map((libro) => libro.id)).toEqual([
      disponible.id,
    ]);

    await harness.navigateByUrl(
      "/consultar?autor=Cervantes&titulo=Quijote&estado=prestado",
      Consultar,
    );

    expect(component.librosFiltrados().map((libro) => libro.id)).toEqual([
      prestado.id,
    ]);
  });

  it("limpia los filtros y elimina los parámetros de la URL", async () => {
    const harness = await RouterTestingHarness.create();
    const component = await harness.navigateByUrl(
      "/consultar?autor=Cervantes&titulo=Quijote&estado=disponible",
      Consultar,
    );

    component.limpiar();
    await harness.fixture.whenStable();

    expect(TestBed.inject(Router).url).toBe("/consultar");
    expect(component.autorInput()).toBe("");
    expect(component.tituloInput()).toBe("");
    expect(component.estadoInput()).toBe("");
  });
});
