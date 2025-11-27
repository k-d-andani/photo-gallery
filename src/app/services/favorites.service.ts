import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable } from "rxjs";
import { Photo } from "./photo.service";

@Injectable({
  providedIn: "root",
})
export class FavoritesService {
  private favorites$ = new BehaviorSubject<Photo[]>(this.loadFavorites());
  private readonly STORAGE_KEY = "photo_favorites";

  constructor() {}

  getFavorites(): Observable<Photo[]> {
    return this.favorites$.asObservable();
  }

  getFavoritesSync(): Photo[] {
    return this.favorites$.getValue();
  }

  addFavorite(photo: Photo): void {
    const current = this.favorites$.getValue();
    if (!current.find((p) => p.id === photo.id)) {
      const updated = [...current, photo];
      this.favorites$.next(updated);
      this.saveFavorites(updated);
    }
  }

  removeFavorite(photoId: string): void {
    const current = this.favorites$.getValue();
    const updated = current.filter((p) => p.id !== photoId);
    this.favorites$.next(updated);
    this.saveFavorites(updated);
  }

  isFavorite(photoId: string): boolean {
    return this.favorites$.getValue().some((p) => p.id === photoId);
  }

  getFavoriteById(photoId: string): Photo | undefined {
    return this.favorites$.getValue().find((p) => p.id === photoId);
  }

  private saveFavorites(favorites: Photo[]): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(favorites));
  }

  private loadFavorites(): Photo[] {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  }
}
