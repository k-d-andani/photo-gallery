import { TestBed } from "@angular/core/testing";
import { PhotoService } from "./photo.service";

describe("PhotoService", () => {
  let service: PhotoService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PhotoService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });

  it("should load more photos", (done) => {
    service.loadMorePhotos(10).subscribe((photos) => {
      expect(photos.length).toBe(10);
      expect(photos[0].id).toBeDefined();
      expect(photos[0].url).toContain("picsum.photos");
      done();
    });
  });

  it("should generate unique photo IDs", (done) => {
    service.loadMorePhotos(5).subscribe((photos1) => {
      service.loadMorePhotos(5).subscribe((photos2) => {
        const ids1 = photos1.map((p) => p.id);
        const ids2 = photos2.map((p) => p.id);
        const allIds = [...ids1, ...ids2];
        const uniqueIds = new Set(allIds);
        expect(uniqueIds.size).toBe(allIds.length);
        done();
      });
    });
  });

  it("should have simulated delay of 200-300ms", (done) => {
    const startTime = Date.now();
    service.loadMorePhotos(1).subscribe(() => {
      const duration = Date.now() - startTime;
      expect(duration).toBeGreaterThanOrEqual(200);
      expect(duration).toBeLessThan(400); // Allow some margin
      done();
    });
  });

  it("should return photos with correct structure", (done) => {
    service.loadMorePhotos(1).subscribe((photos) => {
      const photo = photos[0];
      expect(photo.id).toBeDefined();
      expect(photo.url).toBeDefined();
      expect(photo.timestamp).toBeDefined();
      expect(typeof photo.id).toBe("string");
      expect(typeof photo.url).toBe("string");
      expect(typeof photo.timestamp).toBe("number");
      done();
    });
  });

  it("should get photo URL", (done) => {
    service.loadMorePhotos(1).subscribe((photos) => {
      const photo = photos[0];
      const url = service.getPhotoUrl(photo);
      expect(url).toBe(photo.url);
      done();
    });
  });
});
