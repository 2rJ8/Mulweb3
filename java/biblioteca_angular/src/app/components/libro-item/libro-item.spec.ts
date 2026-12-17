import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Libro } from '../../models/libro';
import { LibroItem } from './libro-item';

describe('LibroItem', () => {
  let component: LibroItem;
  let fixture: ComponentFixture<LibroItem>;
  const libro = new Libro('El Quijote', 'Cervantes', 520, false, 'quijote-id', 'Novela');

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LibroItem],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(LibroItem);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('libro', libro);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('muestra la información del libro y enlaza a su detalle', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.textContent).toContain('El Quijote');
    expect(compiled.textContent).toContain('Cervantes');
    expect(compiled.textContent).toContain('520 páginas');
    expect(compiled.textContent).toContain('Novela');
    expect(compiled.querySelector('a')?.getAttribute('href')).toBe('/libro/quijote-id');
    expect(compiled.querySelector('.badge')?.classList.contains('bg-success')).toBe(true);
  });

  it('emite el libro en las salidas de préstamo y eliminación', () => {
    const togglePrestado = vi.fn();
    const eliminar = vi.fn();
    component.togglePrestado.subscribe(togglePrestado);
    component.eliminar.subscribe(eliminar);
    const botones = fixture.nativeElement.querySelectorAll('button') as NodeListOf<HTMLButtonElement>;

    botones[0].click();
    botones[1].click();

    expect(togglePrestado).toHaveBeenCalledWith(libro);
    expect(eliminar).toHaveBeenCalledWith(libro);
  });
});
