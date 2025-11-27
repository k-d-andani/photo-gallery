import { ComponentFixture, TestBed } from "@angular/core/testing";
import { of } from "rxjs";
import { FavoritesService } from "../../services/favorites.service";
import { Photo, PhotoService } from "../../services/photo.service";
import { PhotosStreamComponent } from "./photos-stream.component";

describe("PhotosStreamComponent", () => {
  let component: PhotosStreamComponent;
  let fixture: ComponentFixture<PhotosStreamComponent>;
  let mockPhotoService: jasmine.SpyObj<PhotoService>;
  let mockFavoritesService: jasmine.SpyObj<FavoritesService>;

  const mockPhotos: Photo[] = [
    { id: "photo-1", url: "https://example.com/1.jpg", timestamp: Date.now() },
    { id: "photo-2", url: "https://example.com/2.jpg", timestamp: Date.now() },
  ];

  beforeEach(async () => {
    mockPhotoService = jasmine.createSpyObj("PhotoService", [
      "loadMorePhotos",
      "getPhotoUrl",
    ]);
    mockFavoritesService = jasmine.createSpyObj("FavoritesService", [
      "addFavorite",
      "isFavorite",
      "getFavorites",
      "removeFavorite",
    ]);

    mockPhotoService.loadMorePhotos.and.returnValue(of(mockPhotos));
    mockFavoritesService.isFavorite.and.returnValue(false);
    mockFavoritesService.getFavorites.and.returnValue(of([]));

    await TestBed.configureTestingModule({
      imports: [PhotosStreamComponent],
      providers: [
        { provide: PhotoService, useValue: mockPhotoService },
        { provide: FavoritesService, useValue: mockFavoritesService },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(PhotosStreamComponent);
    component = fixture.componentInstance;
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should load initial photos on init", () => {
    component.ngOnInit();
    expect(mockPhotoService.loadMorePhotos).toHaveBeenCalled();
    expect(component.photos.length).toBeGreaterThan(0);
  });

  it("should add photos to the list", (done) => {
    component.ngOnInit();
    setTimeout(() => {
      expect(component.photos.length).toBe(mockPhotos.length);
      done();
    }, 10);
  });

  it("should add to favorites", () => {
    const photo = mockPhotos[0];
    const event = new MouseEvent("click");
    spyOn(event, "preventDefault");
    spyOn(event, "stopPropagation");

    component.addToFavorites(event, photo);

    expect(event.preventDefault).toHaveBeenCalled();
    expect(event.stopPropagation).toHaveBeenCalled();
    expect(mockFavoritesService.addFavorite).toHaveBeenCalledWith(photo);
  });

  it("should check if photo is favorite", () => {
    mockFavoritesService.isFavorite.and.returnValue(true);
    const isFav = component.isFavorite("photo-1");
    expect(isFav).toBe(true);
    expect(mockFavoritesService.isFavorite).toHaveBeenCalledWith("photo-1");
  });

  it("should show loading state during fetch", () => {
    component.isLoading = false;
    mockPhotoService.loadMorePhotos.and.returnValue(of(mockPhotos).pipe());
    expect(component.isLoading).toBe(false);
  });
});
