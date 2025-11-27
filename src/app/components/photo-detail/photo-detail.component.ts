import { CommonModule } from "@angular/common";
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  OnInit,
} from "@angular/core";
import { MatButtonModule } from "@angular/material/button";
import { ActivatedRoute, Router } from "@angular/router";
import { FavoritesService } from "../../services/favorites.service";
import { Photo, PhotoService } from "../../services/photo.service";

@Component({
  selector: "app-photo-detail",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, MatButtonModule],
  template: `
    <div class="detail-container" *ngIf="photo">
      <div class="photo-wrapper">
        <img [src]="photo.url" [alt]="'Photo ' + photo.id" class="full-photo" />
        <div class="button-container">
          <button
            mat-raised-button
            color="warn"
            (click)="removeFromFavorites()"
            class="remove-btn"
          >
            Remove from Favorites
          </button>
          <button mat-raised-button (click)="goBack()" class="back-btn">
            Back to Favorites
          </button>
        </div>
      </div>
    </div>
    <div class="not-found" *ngIf="!photo">
      <div class="not-found-card">
        <p>Photo not found</p>
        <small>This photo may have been removed from your favorites.</small>
        <button mat-raised-button (click)="goToFavorites()">
          View Favorites
        </button>
      </div>
    </div>
  `,
  styles: [
    `
      .detail-container {
        display: flex;
        align-items: center;
        justify-content: center;
        min-height: calc(100vh - 64px);
        padding: 20px;
        background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
      }

      .photo-wrapper {
        position: relative;
        max-width: 600px;
        width: 100%;
        animation: fadeIn 0.3s ease;
      }

      @keyframes fadeIn {
        from {
          opacity: 0;
          transform: translateY(20px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      .full-photo {
        width: 100%;
        height: auto;
        border-radius: 12px;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
        display: block;
      }

      .button-container {
        display: flex;
        justify-content: center;
        gap: 16px;
        margin-top: 28px;
        flex-wrap: wrap;
      }

      .remove-btn,
      .back-btn {
        min-width: 160px;
        padding: 12px 24px;
        font-size: 14px;
        font-weight: 500;
        transition: all 0.2s ease;

        &:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        }

        &:active {
          transform: translateY(0);
        }
      }

      .not-found {
        display: flex;
        align-items: center;
        justify-content: center;
        min-height: calc(100vh - 64px);
        padding: 20px;
        background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
      }

      .not-found-card {
        background: white;
        border-radius: 12px;
        padding: 40px;
        text-align: center;
        max-width: 400px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);

        p {
          font-size: 20px;
          font-weight: 500;
          color: #333;
          margin-bottom: 8px;
        }

        small {
          color: #999;
          display: block;
          margin-bottom: 24px;
          font-size: 14px;
        }

        button {
          min-width: 180px;
        }
      }

      @media (max-width: 768px) {
        .detail-container {
          padding: 16px;
        }

        .photo-wrapper {
          max-width: 100%;
        }

        .button-container {
          flex-direction: column;
        }

        .remove-btn,
        .back-btn {
          width: 100%;
        }
      }
    `,
  ],
})
export class PhotoDetailComponent implements OnInit {
  photo: Photo | undefined;
  private photoId: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private favoritesService: FavoritesService,
    private photoService: PhotoService,
    private cdr: ChangeDetectorRef
  ) {
    this.favoritesService.getFavorites().subscribe(() => {
      this.cdr.markForCheck();
    });
  }

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      this.photoId = params["id"];
      if (this.photoId) {
        this.loadPhoto();
      }
    });
  }

  private loadPhoto(): void {
    if (this.photoId) {
      // First try to get from favorites, then from all photos
      this.photo = this.favoritesService.getFavoriteById(this.photoId);
      if (!this.photo) {
        this.photo = this.photoService.getPhotoById(this.photoId);
      }
      this.cdr.markForCheck();
    }
  }

  removeFromFavorites(): void {
    if (this.photoId) {
      this.favoritesService.removeFavorite(this.photoId);
      this.cdr.markForCheck();
      this.router.navigate(["/favorites"]);
    }
  }

  goBack(): void {
    this.router.navigate(["/favorites"]);
  }

  goToFavorites(): void {
    this.router.navigate(["/favorites"]);
  }
}
