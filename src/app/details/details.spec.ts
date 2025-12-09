import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of, throwError } from 'rxjs';
import { Details } from './details'; // Adjust path if necessary
import { Data } from '../services/data'; // Adjust path if necessary
import { By } from '@angular/platform-browser';

// Mock data to simulate the API response
const mockPokemonDetails = {
  name: 'pikachu',
  height: 4,
  weight: 60,
  base_experience: 112,
  types: [{ type: { name: 'electric' } }],
  stats: [
    { base_stat: 35, stat: { name: 'hp' } },
    { base_stat: 55, stat: { name: 'attack' } },
  ],
  sprites: {
    front_default: 'default_front_image.png',
    other: {
      home: {
        front_default: 'home_image.png',
        front_shiny: 'home_shiny_image.png',
      },
      dream_world: {
        front_default: 'dream_world_image.png',
      },
      'official-artwork': {
        front_default: 'official_art_image.png',
      },
    },
  },
};

describe('DetailsComponent', () => {
  let component: Details;
  let fixture: ComponentFixture<Details>;
  let mockDataService: jasmine.SpyObj<Data>;
  let mockActivatedRoute: any;

  beforeEach(async () => {
    // Create spy object for Data service methods
    mockDataService = jasmine.createSpyObj('Data', ['getMoreData']);
    
    // Create mock ActivatedRoute with a value for the 'name' parameter
    mockActivatedRoute = {
      snapshot: {
        paramMap: {
          get: (param: string) => (param === 'name' ? 'pikachu' : null),
        },
      },
    };

    await TestBed.configureTestingModule({
      imports: [Details], // Import the standalone component
      providers: [
        { provide: Data, useValue: mockDataService },
        { provide: ActivatedRoute, useValue: mockActivatedRoute },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Details);
    component = fixture.componentInstance;
    
    // Set up the mock service response for the most common test case
    mockDataService.getMoreData.and.returnValue(of(mockPokemonDetails));
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call getMoreData on ngOnInit and populate pokemonDetails', () => {
    // Manually trigger ngOnInit, as it runs automatically during fixture.detectChanges() 
    // but here we check the spy was called correctly first.
    component.ngOnInit(); 
    
    expect(mockDataService.getMoreData).toHaveBeenCalledOnceWith('pikachu');
    
    // Check that the data service observable result updates the component property
    expect(component.pokemonDetails).toEqual(mockPokemonDetails);
    
    // Check initial hero image selection logic (prioritizes 'home' default)
    expect(component.heroImage).toBe(mockPokemonDetails.sprites.other.home.front_default);
  });

  it('should render the details in the template after data loads', () => {
    fixture.detectChanges(); // Triggers ngOnInit and template rendering/data binding

    // Check if the name is rendered
    const nameHeader: HTMLElement = fixture.nativeElement.querySelector('h1');
    expect(nameHeader.textContent).toContain('pikachu');

    // Check if the hero image is rendered correctly
    const heroImg: HTMLImageElement = fixture.debugElement.query(By.css('.hero img')).nativeElement;
    expect(heroImg.src).toContain('home_image.png');
    
    // Check dynamic data points in the 'details' section
    const detailsElement: HTMLElement = fixture.nativeElement.querySelector('.details');
    expect(detailsElement.querySelector('.type')?.textContent).toContain('Type: electric');
    expect(detailsElement.textContent).toContain('Height: 4');
    expect(detailsElement.textContent).toContain('Weight: 60');
    expect(detailsElement.textContent).toContain('Attack: 55');
    expect(detailsElement.textContent).toContain('Experience: 112');
  });

  it('should use front_default if home image is missing', () => {
    // Create a modified mock where the preferred image path is missing
    const fallbackPokemonDetails = {
        ...mockPokemonDetails,
        sprites: {
            ...mockPokemonDetails.sprites,
            other: {
                ...mockPokemonDetails.sprites.other,
                home: null, // Simulate missing 'home' object
            },
        }
    };
    
    // Update the spy to return the fallback data
    mockDataService.getMoreData.and.returnValue(of(fallbackPokemonDetails));

    fixture.detectChanges(); // Trigger ngOnInit

    expect(component.heroImage).toBe(fallbackPokemonDetails.sprites.front_default);
    const heroImg: HTMLImageElement = fixture.debugElement.query(By.css('.hero img')).nativeElement;
    expect(heroImg.src).toContain('default_front_image.png');
  });


  it('should change the hero image when a tiny image is clicked', () => {
    fixture.detectChanges(); // Render initial state

    // Find the second tiny image (official-artwork)
    const tinyImages = fixture.debugElement.queryAll(By.css('.tinyimages img'));
    const officialArtImage = tinyImages[1].nativeElement as HTMLImageElement;

    // Simulate a user click event on the tiny image
    officialArtImage.click(); 

    // The component's heroImage property should update
    expect(component.heroImage).toBe(mockPokemonDetails.sprites.other['official-artwork'].front_default);

    // The DOM should update automatically due to Angular change detection within the event handler
    const heroImg: HTMLImageElement = fixture.debugElement.query(By.css('.hero img')).nativeElement;
    expect(heroImg.src).toContain('official_art_image.png');
  });

  it('should handle navigation without a name parameter gracefully', () => {
    // Override the mock route setup to return null for 'name'
    mockActivatedRoute.snapshot.paramMap.get = (param: string) => null;
    
    component.ngOnInit();

    // The service should not have been called
    expect(mockDataService.getMoreData).not.toHaveBeenCalled();
    // The details should remain null
    expect(component.pokemonDetails).toBeNull();
  });
});
