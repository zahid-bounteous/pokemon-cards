import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PokemonList } from './pokemon-list';
import { Data } from '../services/data';
import { RouterTestingModule } from '@angular/router/testing';
import { of } from 'rxjs';

/* MOCK SERVICE */
class MockData {
  getAllPokemonNames = jasmine.createSpy('getAllPokemonNames').and.returnValue(
    of({
      results: [
        { name: 'pikachu' },
        { name: 'bulbasaur' },
        { name: 'charmander' },
        { name: 'squirtle' },
      ]
    })
  );

  getMoreData = jasmine.createSpy('getMoreData').and.callFake((name: string) => {
    return of({
      name,
      height: 10,
      sprites: { other: { home: { front_default: 'img-url' } } },
      types: [{ type: { name: 'electric' }}],
      stats: [
        { base_stat: 100 }, // health
        { base_stat: 50 }   // attack
      ]
    });
  });
}

describe('PokemonList Template Rendering', () => {
  let fixture: ComponentFixture<PokemonList>;
  let component: PokemonList;
  let mock: MockData;

  beforeEach(async () => {
    mock = new MockData();

    await TestBed.configureTestingModule({
      imports: [PokemonList, RouterTestingModule],
      providers: [{ provide: Data, useValue: mock }]
    }).compileComponents();

    fixture = TestBed.createComponent(PokemonList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  /* -------------------------------------------------------
      SEARCH INPUT
  -------------------------------------------------------- */
  it('should call search() when typing in search box', () => {
    spyOn(component, 'search').and.callThrough();

    const input: HTMLInputElement = fixture.nativeElement.querySelector('.search-box');
    input.value = 'pika';
    input.dispatchEvent(new Event('input'));

    fixture.detectChanges();

    expect(component.search).toHaveBeenCalledWith('pika');
  });

  /* -------------------------------------------------------
      POKEMON GRID RENDERING
  -------------------------------------------------------- */
  it('should render pokemon cards', () => {
    fixture.detectChanges();

    const cards = fixture.nativeElement.querySelectorAll('.box');
    expect(cards.length).toBe(component.pokemons.length);
  });

  it('should display the correct pokemon name', () => {
    fixture.detectChanges();

    const card = fixture.nativeElement.querySelector('.box .title');
    expect(card.textContent.trim()).toBe(component.pokemons[0].name);
  });

  it('should render pokemon image correctly', () => {
    fixture.detectChanges();

    const img: HTMLImageElement = fixture.nativeElement.querySelector('.box img');
    expect(img.src).toContain('img-url');
  });

  it('should show Type, Height, Health, Attack', () => {
    fixture.detectChanges();

    const card = fixture.nativeElement.querySelector('.box');
    expect(card.textContent).toContain('Type: electric');
    expect(card.textContent).toContain('Height: 10');
    expect(card.textContent).toContain('Health: 100');
    expect(card.textContent).toContain('Attack: 50');
  });

  /* -------------------------------------------------------
      EMPTY STATE
  -------------------------------------------------------- */
  it('should show "No Pokemon Found" when pokemons array is empty', () => {
    component.pokemons = [];
    fixture.detectChanges();

    const emptyMsg = fixture.nativeElement.querySelector('h2');
    expect(emptyMsg.textContent).toContain('No Pokemon Found');
  });

  /* -------------------------------------------------------
      PAGINATION BUTTONS
  -------------------------------------------------------- */
  it('should render Prev and Next buttons', () => {
    const prevBtn = fixture.nativeElement.querySelector('.custom-pagination button:first-child');
    const nextBtn = fixture.nativeElement.querySelector('.custom-pagination button:last-child');

    expect(prevBtn.textContent.trim()).toBe('Prev');
    expect(nextBtn.textContent.trim()).toBe('Next');
  });

  it('Prev should be disabled on first page', () => {
    component.page = 1;
    fixture.detectChanges();

    const prevBtn: HTMLButtonElement = fixture.nativeElement.querySelector('.custom-pagination button:first-child');
    expect(prevBtn.disabled).toBeTrue();
  });

  it('Next should be disabled on last page', () => {
    component.page = component.totalPages;
    fixture.detectChanges();

    const nextBtn: HTMLButtonElement = fixture.nativeElement.querySelector('.custom-pagination button:last-child');
    expect(nextBtn.disabled).toBeTrue();
  });

  /* -------------------------------------------------------
      PAGE NUMBER BUTTONS & ELLIPSIS
   -------------------------------------------------------- */
  it('should render page number buttons from getVisiblePages()', () => {
    spyOn(component, 'getVisiblePages').and.returnValue([1, 2, '...', 10]);
    fixture.detectChanges();

    const buttons = fixture.nativeElement.querySelectorAll('.custom-pagination button');

    // All button labels:
    const labels = Array.from(buttons).map((b: any) => b.textContent.trim());

    expect(labels).toContain('1');
    expect(labels).toContain('2');
    expect(labels).toContain('...');
    expect(labels).toContain('10');
  });

  it('should call onPageClick when clicking a page number', () => {
    spyOn(component, 'onPageClick');

    // simulate pages
    spyOn(component, 'getVisiblePages').and.returnValue([1, 2, 3]);
    fixture.detectChanges();

    const btn = fixture.nativeElement.querySelector('.custom-pagination button:nth-child(2)'); // page 1 button
    btn.click();

    expect(component.onPageClick).toHaveBeenCalled();
  });

  it('should NOT call onPageClick when clicking ellipsis', () => {
    spyOn(component, 'onPageClick');

    spyOn(component, 'getVisiblePages').and.returnValue([1, '...', 10]);
    fixture.detectChanges();

    const ellipsisBtn = fixture.nativeElement.querySelector('.custom-pagination button:nth-child(3)');
    ellipsisBtn.click();

    expect(component.onPageClick).not.toHaveBeenCalledWith('...');
  });

  /* -------------------------------------------------------
      ROUTER LINK CHECK
   -------------------------------------------------------- */
  it('pokemon card should have correct routerLink', () => {
    fixture.detectChanges();

    const card = fixture.nativeElement.querySelector('.box');
    const linkAttr = card.getAttribute('ng-reflect-router-link');

    expect(linkAttr).toContain('/details');
    expect(linkAttr).toContain(component.pokemons[0].name);
  });

});
