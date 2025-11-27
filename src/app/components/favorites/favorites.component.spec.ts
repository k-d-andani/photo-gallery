import { ComponentFixture, TestBed } from "@angular/core/testing";
import { Router } from "@angular/router";
import { of } from "rxjs";
import { FavoritesService } from "../../services/favorites.service";
import { Photo } from "../../services/photo.service";
import { FavoritesComponent } from "./favorites.component";

describe("FavoritesComponent", () => {
  let component: FavoritesComponent;
  let fixture: ComponentFixture<FavoritesComponent>;
  let mockFavoritesService: jasmine.SpyObj<FavoritesService>;
  let mockRouter: jasmine.SpyObj<Router>;

  const mockPhotos: Photo[] = [
    { id: "photo-1", url: "https://example.com/1.jpg", timestamp: Date.now() },
    { id: "photo-2", url: "https://example.com/2.jpg", timestamp: Date.now() },
  ];

  beforeEach(async () => {
    mockFavoritesService = jasmine.createSpyObj("FavoritesService", [
      "getFavorites",
      "removeFavorite",
    ]);
    mockRouter = jasmine.createSpyObj("Router", ["navigate"]);
    mockFavoritesService.getFavorites.and.returnValue(of(mockPhotos));

    await TestBed.configureTestingModule({
      imports: [FavoritesComponent],
      providers: [
        { provide: FavoritesService, useValue: mockFavoritesService },
        { provide: Router, useValue: mockRouter },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(FavoritesComponent);
    component = fixture.componentInstance;
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should load favorites on init", (done) => {
    component.ngOnInit();
    setTimeout(() => {
      expect(component.favorites.length).toBe(2);
      expect(component.favorites[0].id).toBe("photo-1");
      done();
    }, 10);
  });

  it("should display empty state when no favorites", () => {
    mockFavoritesService.getFavorites.and.returnValue(of([]));
    component.ngOnInit();
    fixture.detectChanges();
    expect(component.favorites.length).toBe(0);
  });

  it("should subscribe to favorites observable", () => {
    component.ngOnInit();
    expect(mockFavoritesService.getFavorites).toHaveBeenCalled();
  });
});
