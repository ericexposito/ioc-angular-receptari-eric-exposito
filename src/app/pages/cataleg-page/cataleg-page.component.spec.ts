import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { API_URL } from '../../api-url';
import { Recepta } from '../../models/recepta.model';
import { RECEPTES } from '../../models/receptes.mock';
import { CatalegPageComponent } from './cataleg-page.component';

describe('CatalegPageComponent', () => {
  let http: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CatalegPageComponent],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()]
    }).compileComponents();

    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
  });

  function crear(receptes: Recepta[] = []): ComponentFixture<CatalegPageComponent> {
    const fixture = TestBed.createComponent(CatalegPageComponent);
    http.expectOne(`${API_URL}/receptes`).flush(receptes);
    fixture.detectChanges();
    return fixture;
  }

  it('should create the page', () => {
    const fixture = crear();
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should count all the recipes at start', () => {
    const fixture = crear(RECEPTES);
    const comptador = (fixture.nativeElement as HTMLElement).querySelector('.comptador');
    expect(comptador?.textContent).toContain('12 receptes trobades');
  });
});
