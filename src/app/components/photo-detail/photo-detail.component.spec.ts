import { ComponentFixture, TestBed } from "@angular/core/testing";
import { ActivatedRoute, Router } from "@angular/router";
import { of } from "rxjs";
import { FavoritesService } from "../../services/favorites.service";
import { Photo } from "../../services/photo.service";
import { PhotoDetailComponent } from "./photo-detail.component";

describe("PhotoDetailComponent", () => {
  let component: PhotoDetailComponent;
  let fixture: ComponentFixture<PhotoDetailComponent>;
  let mockActivatedRoute: any;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockFavoritesService: jasmine.SpyObj<FavoritesService>;

  const mockPhoto: Photo = {
    id: "photo-1",
    url: "https://example.com/photo.jpg",
    timestamp: Date.now(),
  };

  beforeEach(async () => {
    mockActivatedRoute = {
      params: of({ id: "photo-1" }),
    };

    mockRouter = jasmine.createSpyObj("Router", ["navigate"]);
    mockFavoritesService = jasmine.createSpyObj("FavoritesService", [
      "getFavoriteById",
      "removeFavorite",
      "getFavorites",
    ]);
    mockFavoritesService.getFavoriteById.and.returnValue(mockPhoto);
    mockFavoritesService.getFavorites.and.returnValue(of([]));

    await TestBed.configureTestingModule({
      imports: [PhotoDetailComponent],
      providers: [
        { provide: ActivatedRoute, useValue: mockActivatedRoute },
        { provide: Router, useValue: mockRouter },
        { provide: FavoritesService, useValue: mockFavoritesService },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(PhotoDetailComponent);
    component = fixture.componentInstance;
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should load photo on init", (done) => {
    component.ngOnInit();
    setTimeout(() => {
      expect(component.photo).toEqual(mockPhoto);
      done();
    }, 10);
  });

  it("should remove photo from favorites and navigate", () => {
    component.photo = mockPhoto;
    component.ngOnInit();
    component.removeFromFavorites();

    expect(mockFavoritesService.removeFavorite).toHaveBeenCalledWith("photo-1");
    expect(mockRouter.navigate).toHaveBeenCalledWith(["/favorites"]);
  });

  it("should handle missing photo", () => {
    mockFavoritesService.getFavoriteById.and.returnValue(undefined);
    component.ngOnInit();
    fixture.detectChanges();
    expect(component.photo).toBeUndefined();
  });

  it("should get photo ID from route params", () => {
    component.ngOnInit();
    expect(mockFavoritesService.getFavoriteById).toHaveBeenCalledWith(
      "photo-1"
    );
  });
});
