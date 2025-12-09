import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { Data } from './data';

describe('Data Service', () => {
  let service: Data;
  let httpMock: HttpTestingController;

  const baseURL = 'https://pokeapi.co/api/v2/pokemon';

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [Data],
    });

    service = TestBed.inject(Data);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify(); // ensure no pending HTTP requests
  });

  /* ------------------------------------------------------
      getPokemons()
  ------------------------------------------------------- */
  it('should fetch pokemons with limit & offset', () => {
    const mockResponse = { results: [] };

    service.getPokemons(12, 24).subscribe((res) => {
      expect(res).toEqual(mockResponse);
    });

    const request = httpMock.expectOne(`${baseURL}?limit=12&offset=24`);
    expect(request.request.method).toBe('GET');

    request.flush(mockResponse);
  });

  /* ------------------------------------------------------
      getMoreData()
  ------------------------------------------------------- */
  it('should fetch Pokémon details by name', () => {
    const mockResponse = { name: 'pikachu' };

    service.getMoreData('pikachu').subscribe((res) => {
      expect(res).toEqual(mockResponse);
    });

    const request = httpMock.expectOne(`${baseURL}/pikachu`);
    expect(request.request.method).toBe('GET');

    request.flush(mockResponse);
  });

  /* ------------------------------------------------------
      getAllPokemonNames()
  ------------------------------------------------------- */
  it('should fetch all pokemon names', () => {
    const mockResponse = { results: [] };

    service.getAllPokemonNames().subscribe((res) => {
      expect(res).toEqual(mockResponse);
    });

    const request = httpMock.expectOne(`${baseURL}?limit=1300&offset=0`);
    expect(request.request.method).toBe('GET');

    request.flush(mockResponse);
  });
});
