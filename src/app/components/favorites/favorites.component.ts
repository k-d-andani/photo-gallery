import { CommonModule } from "@angular/common";
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  OnInit,
} from "@angular/core";
import { Router, RouterModule } from "@angular/router";
import { FavoritesService } from "../../services/favorites.service";
import { Photo } from "../../services/photo.service";

@Component({
  selector: "app-favorites",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="favorites-container">
      <div *ngIf="favorites.length === 0" class="empty-state">
        <div class="empty-icon">★</div>
        <p>No favorites yet</p>
        <small>Add some photos from the gallery to get started!</small>
      </div>
      <div *ngIf="favorites.length > 0">
        <h2 class="favorites-title">My Favorites ({{ favorites.length }})</h2>
        <div class="favorites-grid">
          <div
            *ngFor="let photo of favorites"
            class="photo-card"
            (click)="navigateToPhoto(photo.id)"
          >
            <img
              [src]="photo.url"
              [alt]="'Favorite ' + photo.id"
              class="photo-image"
              loading="lazy"
            />
            <div class="photo-overlay">
              <button
                class="remove-btn"
                (click)="removeFromFavorites($event, photo.id)"
                [attr.aria-label]="'Remove ' + photo.id + ' from favorites'"
              >
                ✕
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .favorites-container {
        padding: 24px;
        min-height: calc(100vh - 64px);
        background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
      }

      .empty-state {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        min-height: 500px;
        text-align: center;
        background: white;
        border-radius: 12px;
        padding: 40px;
        margin: 0 auto;
        max-width: 400px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
      }

      .empty-icon {
        font-size: 64px;
        margin-bottom: 16px;
        opacity: 0.5;
      }

      .empty-state p {
        font-size: 20px;
        font-weight: 500;
        color: #333;
        margin-bottom: 8px;
      }

      .empty-state small {
        color: #999;
        font-size: 14px;
      }

      .favorites-title {
        font-size: 28px;
        font-weight: 300;
        margin-bottom: 24px;
        color: #333;
        text-align: center;
      }

      .favorites-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
        gap: 20px;
        max-width: 1400px;
        margin: 0 auto;
      }

      .photo-card {
        position: relative;
        overflow: hidden;
        border-radius: 12px;
        cursor: pointer;
        aspect-ratio: 2/3;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        background: white;

        &:hover {
          transform: translateY(-8px);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
        }

        &:focus-within {
          outline: 2px solid #3f51b5;
          outline-offset: 2px;
        }
      }

      .photo-image {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
        transition: transform 0.3s ease;
      }

      .photo-card:hover .photo-image {
        transform: scale(1.05);
      }

      .photo-overlay {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.7);
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0;
        transition: opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      }

      .photo-card:hover .photo-overlay {
        opacity: 1;
      }

      .remove-btn {
        background: #ff6b6b;
        color: white;
        border: none;
        border-radius: 50%;
        width: 48px;
        height: 48px;
        font-size: 24px;
        cursor: pointer;
        transition: all 0.2s ease;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: bold;

        &:hover {
          background: #ff5252;
          transform: scale(1.1);
        }

        &:active {
          transform: scale(0.95);
        }
      }

      @media (max-width: 768px) {
        .favorites-container {
          padding: 16px;
        }

        .favorites-grid {
          grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
          gap: 12px;
        }

        .favorites-title {
          font-size: 22px;
        }
      }
    `,
  ],
})
export class FavoritesComponent implements OnInit {
  favorites: Photo[] = [];

  constructor(
    private favoritesService: FavoritesService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.favoritesService.getFavorites().subscribe((favorites) => {
      this.favorites = favorites;
      this.cdr.markForCheck();
    });
  }

  navigateToPhoto(photoId: string): void {
    this.router.navigate(["/photos", photoId]);
  }

  removeFromFavorites(event: Event, photoId: string): void {
    event.stopPropagation();
    this.favoritesService.removeFavorite(photoId);
    this.cdr.markForCheck();
  }
}
