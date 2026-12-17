import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { Libro } from '../../models/libro';
import { Biblioteca } from '../../services/biblioteca';
import { DetalleLibro } from './detalle-libro';

describe('DetalleLibro', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetalleLibro],
      providers: [
        provideRouter([
          { path: 'libro/:id', component: DetalleLibro },
          { path: 'consultar', component: DetalleLibro },
        ]),
      ],
    }).compileComponents();
  });

  it('muestra un aviso cuando el id no existe', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/libro/999', DetalleLibro);

    expect(harness.routeNativeElement?.textContent).toContain(
      'No se encontró ningún libro con ese ID',
    );
  });

  it('valida la edición y persiste los cambios correctos', async () => {
    const libro = new Libro('Dune', 'Frank Herbert', 412, false, 'dune-id', 'Ciencia ficción');
    const biblioteca = TestBed.inject(Biblioteca);
    biblioteca.setBiblioteca([libro]);
    const harness = await RouterTestingHarness.create();
    const component = await harness.navigateByUrl('/libro/dune-id', DetalleLibro);

    component.editarLibro();
    expect(component.titulo()).toBe('Dune');
    component.titulo.set('Dune revisado');
    component.paginas.set(0);
    component.guardarCambios();
    expect(component.mensajeError()).toBeTruthy();
    expect(biblioteca.obtenerPorId(libro.id)?.titulo).toBe('Dune');

    component.autor.set('Frank Herbert');
    component.paginas.set(420);
    component.guardarCambios();

    expect(component.libro()?.titulo).toBe('Dune revisado');
    expect(component.libro()?.paginas).toBe(420);
    expect(component.modoEdicion()).toBe(false);
    expect(JSON.parse(window.sessionStorage.getItem('biblioteca')!)[0].titulo)
      .toBe('Dune revisado');
  });

  it('impide editar un título que ya pertenece a otro libro', async () => {
    const libro = new Libro('El Quijote', 'Cervantes', 520, false, 'quijote-id');
    const otroLibro = new Libro('La Celestina', 'Fernando de Rojas', 200, false, 'celestina-id');
    const biblioteca = TestBed.inject(Biblioteca);
    biblioteca.setBiblioteca([libro, otroLibro]);
    const harness = await RouterTestingHarness.create();
    const component = await harness.navigateByUrl('/libro/quijote-id', DetalleLibro);

    component.editarLibro();
    component.titulo.set(' la celestina ');
    component.guardarCambios();

    expect(component.errorTitulo()).toBe('Ya existe un libro con ese título.');
    expect(component.modoEdicion()).toBe(true);
    expect(biblioteca.obtenerPorId(libro.id)?.titulo).toBe('El Quijote');
  });
});
