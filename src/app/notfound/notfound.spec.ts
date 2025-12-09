import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Notfound } from './notfound';
import { RouterTestingModule } from '@angular/router/testing';
import { By } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';

describe('Notfound Component', () => {
  let fixture: ComponentFixture<Notfound>;
  let component: Notfound;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Notfound, RouterTestingModule]
    }).compileComponents();

    fixture = TestBed.createComponent(Notfound);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should render "Page Not Found" text', () => {
    const link: HTMLElement = fixture.nativeElement.querySelector('a');
    expect(link.textContent?.trim()).toBe('Page Not Found');
  });

  it('should have routerLink="/" on the <a> tag', () => {
  const link: HTMLElement = fixture.debugElement.query(By.css('a')).nativeElement;
  const reflectValue = link.getAttribute('ng-reflect-router-link');

  expect(reflectValue).toBe('/');
});


  it('should have routerLink="/" on the <button> tag', () => {
  const button: HTMLElement = fixture.debugElement.query(By.css('button')).nativeElement;
  const reflectValue = button.getAttribute('ng-reflect-router-link');

  expect(reflectValue).toBe('/');
});


  it('should contain the outer .container div', () => {
    const container = fixture.nativeElement.querySelector('.container');
    expect(container).toBeTruthy();
  });
});
