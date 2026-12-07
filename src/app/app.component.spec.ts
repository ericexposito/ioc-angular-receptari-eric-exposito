import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app.component';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([])]
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the app name in the h1', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Receptari');
  });

  it('should show the four main destinations', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const enllacos = (fixture.nativeElement as HTMLElement).querySelectorAll('.menu a');
    expect(enllacos.length).toBe(4);
  });
});
