import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app.component';
import { API_URL } from './api-url';
import { Recepta } from './models/recepta.model';
import { RECEPTES } from './models/receptes.mock';

describe('App', () => {
  let http: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()]
    }).compileComponents();

    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
  });

  function crear(receptes: Recepta[] = []): ComponentFixture<App> {
    const fixture = TestBed.createComponent(App);
    http.expectOne(`${API_URL}/receptes`).flush(receptes);
    fixture.detectChanges();
    return fixture;
  }

  it('should create the app', () => {
    const fixture = crear();
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the app name in the h1', () => {
    const fixture = crear();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Receptari');
  });

  it('should list all the recipes at start', () => {
    const fixture = crear(RECEPTES);
    const targetes = (fixture.nativeElement as HTMLElement).querySelectorAll('app-recepta-card');
    expect(targetes.length).toBe(12);
  });
});
