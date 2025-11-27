import { ComponentFixture, TestBed } from "@angular/core/testing";
import { Router } from "@angular/router";
import { Subject } from "rxjs";
import { HeaderComponent } from "./header.component";

describe("HeaderComponent", () => {
  let component: HeaderComponent;
  let fixture: ComponentFixture<HeaderComponent>;
  let mockRouter: jasmine.SpyObj<Router>;
  let routerEventsSubject: Subject<any>;

  beforeEach(async () => {
    routerEventsSubject = new Subject();
    mockRouter = jasmine.createSpyObj("Router", ["navigate"], {
      url: "/",
      events: routerEventsSubject.asObservable(),
    });

    await TestBed.configureTestingModule({
      imports: [HeaderComponent],
      providers: [{ provide: Router, useValue: mockRouter }],
    }).compileComponents();

    fixture = TestBed.createComponent(HeaderComponent);
    component = fixture.componentInstance;
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should highlight photos route", () => {
    Object.defineProperty(mockRouter, "url", {
      value: "/",
      configurable: true,
    });
    component.ngOnInit();
    expect(component.isPhotosRoute).toBe(true);
    expect(component.isFavoritesRoute).toBe(false);
  });

  it("should highlight favorites route", () => {
    Object.defineProperty(mockRouter, "url", {
      value: "/favorites",
      configurable: true,
    });
    component.ngOnInit();
    expect(component.isPhotosRoute).toBe(false);
    expect(component.isFavoritesRoute).toBe(true);
  });

  it("should navigate to photos", () => {
    component.navigateToPhotos();
    expect(mockRouter.navigate).toHaveBeenCalledWith(["/"]);
  });

  it("should navigate to favorites", () => {
    component.navigateToFavorites();
    expect(mockRouter.navigate).toHaveBeenCalledWith(["/favorites"]);
  });
});
