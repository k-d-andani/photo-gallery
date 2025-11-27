import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, delay, of } from 'rxjs';

export interface Photo {
  id: string;
  url: string;
  timestamp: number;
}

@Injectable({
  providedIn: 'root',
})
export class PhotoService {
  private allPhotos$ = new BehaviorSubject<Map<string, Photo>>(new Map());
  private photoIdCounter = 0;

  constructor() {}

  /**
   * Load more photos with a simulated API delay (300-400ms)
   */
  loadMorePhotos(count: number = 10): Observable<Photo[]> {
    const delay$ = Math.random() * 100 + 300; // 300-400ms delay

    const newPhotos = Array.from({ length: count }, () => {
      const photo = {
        id: `photo-${this.photoIdCounter++}`,
        url: `https://picsum.photos/200/300?random=${this.photoIdCounter}`,
        timestamp: Date.now(),
      };
      // Store photo in map for later retrieval
      const currentPhotos = this.allPhotos$.getValue();
      currentPhotos.set(photo.id, photo);
      this.allPhotos$.next(currentPhotos);
      return photo;
    });

    return of(newPhotos).pipe(delay(delay$));
  }

  getPhotoUrl(photo: Photo): string {
    return photo.url;
  }

  getPhotoById(photoId: string): Photo | undefined {
    return this.allPhotos$.getValue().get(photoId);
  }
}
