import { TestBed } from '@angular/core/testing';
import { RouteSummary } from '../../../core/models/route.model';
import { RouteCardComponent } from './route-card.component';

const route: RouteSummary = {
  id: 'bus-88-a',
  code: '88-A',
  type: 'BUS',
  name: 'Hospital Regional – Centro – Terminal',
  fare: 0.2,
  specialFare: null,
  color: '#E53935',
  priority: true,
};

describe('RouteCardComponent', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [RouteCardComponent] });
  });

  it('muestra la etiqueta de tipo de unidad (Bus / Microbús)', () => {
    const fixture = TestBed.createComponent(RouteCardComponent);
    fixture.componentRef.setInput('route', route);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Bus');

    fixture.componentRef.setInput('route', { ...route, type: 'MICROBUS' });
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Microbús');
  });

  it('permite seleccionar una tarjeta no seleccionada al hacer clic en la variante del mapa', () => {
    const fixture = TestBed.createComponent(RouteCardComponent);
    const component = fixture.componentInstance;
    const emitSpy = vi.spyOn(component.viewOnMap, 'emit');
    fixture.componentRef.setInput('route', route);
    fixture.componentRef.setInput('variant', 'map');
    fixture.detectChanges();

    const article = fixture.nativeElement.querySelector('article') as HTMLElement;
    expect(article.getAttribute('role')).toBe('button');

    // Abrir el menú de tres puntos no dispara la selección de la tarjeta
    const menuButton = fixture.nativeElement.querySelector(
      'button[aria-label="Más opciones para la ruta 88-A"]',
    ) as HTMLButtonElement;
    menuButton.click();
    expect(emitSpy).not.toHaveBeenCalled();

    // Hacer clic en la tarjeta sí selecciona la ruta en el mapa
    article.click();
    expect(emitSpy).toHaveBeenCalledTimes(1);
    expect(emitSpy).toHaveBeenCalledWith(route);
  });

  it('mantiene selected como estado visual en la variante del mapa', () => {
    const fixture = TestBed.createComponent(RouteCardComponent);
    fixture.componentRef.setInput('route', route);
    fixture.componentRef.setInput('variant', 'map');
    fixture.componentRef.setInput('selected', true);
    fixture.detectChanges();

    const article = fixture.nativeElement.querySelector('article') as HTMLElement;
    expect(article.classList).toContain('bg-routesv-blue-100');
    expect(article.classList).toContain('border-routesv-blue-300');
  });

  it('emite viewOnMap desde el menú y etiqueta sus opciones con el código', () => {
    const fixture = TestBed.createComponent(RouteCardComponent);
    const component = fixture.componentInstance;
    const emitSpy = vi.spyOn(component.viewOnMap, 'emit');
    fixture.componentRef.setInput('route', route);
    fixture.detectChanges();

    const menuButton = fixture.nativeElement.querySelector(
      'button[aria-label="Más opciones para la ruta 88-A"]',
    );
    expect(menuButton).not.toBeNull();
    (fixture.nativeElement.querySelector('button') as HTMLButtonElement).click();

    const buttons = Array.from(
      fixture.nativeElement.querySelectorAll('button'),
    ) as HTMLButtonElement[];
    const viewOnMapButton = buttons.find((button) =>
      button.textContent?.includes('Ver en el mapa'),
    );
    viewOnMapButton!.click();

    expect(emitSpy).toHaveBeenCalledWith(route);
  });
});
