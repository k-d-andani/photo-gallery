import { CommonModule } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ElementRef,
  OnInit,
  ViewChild,
} from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Router, RouterModule } from '@angular/router';
import { FavoritesService } from '../../services/favorites.service';
import { Photo, PhotoService } from '../../services/photo.service';

@Component({
  selector: 'app-photos-stream',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    RouterModule,
    MatProgressSpinnerModule,
    MatCardModule,
  ],
  template: `
    <div class="photos-container">
      <div class="photos-grid" #photosGrid>
        <div
          *ngFor="let photo of photos"
          class="photo-card"
          (click)="navigateToPhoto(photo.id)"
        >
          <img
            [src]="photo.url"
            [alt]="'Photo ' + photo.id"
            class="photo-image"
            loading="lazy"
          />
          <div class="photo-overlay">
            <button
              class="favorite-btn"
              [class.is-favorite]="isFavorite(photo.id)"
              (click)="toggleFavorite($event, photo)"
              [attr.aria-label]="
                isFavorite(photo.id)
                  ? 'Remove from favorites'
                  : 'Add to favorites'
              "
            >
              {{ isFavorite(photo.id) ? '★' : '☆' }}
            </button>
          </div>
        </div>
      </div>
      <div class="loader" *ngIf="isLoading">
        <mat-spinner [diameter]="50"></mat-spinner>
        <p>Loading more photos...</p>
      </div>
      <div #scrollTrigger class="scroll-trigger"></div>
    </div>
  `,
  styles: [
    `
      .photos-container {
        padding: 24px;
        min-height: calc(100vh - 64px);
        background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
      }

      .photos-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
        gap: 20px;
        margin-bottom: 40px;
        max-width: 1400px;
        margin-left: auto;
        margin-right: auto;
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
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0);
        display: flex;
        align-items: flex-end;
        justify-content: flex-end;
        padding: 12px;
        transition: background 0.2s ease;
      }

      .photo-card:hover .photo-overlay {
        background: rgba(0, 0, 0, 0.4);
      }

      .favorite-btn {
        background: white;
        border: none;
        width: 44px;
        height: 44px;
        border-radius: 50%;
        font-size: 24px;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.2s ease;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
        opacity: 0.9;

        &:hover {
          transform: scale(1.15);
          opacity: 1;
        }

        &:active {
          transform: scale(0.95);
        }

        &.is-favorite {
          color: #ff6b6b;
        }
      }

      .loader {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 20px;
        padding: 40px 20px;
        text-align: center;
        background: white;
        border-radius: 12px;
        margin: 0 auto;
        max-width: 300px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);

        p {
          color: #666;
          font-weight: 500;
        }
      }

      .scroll-trigger {
        height: 100px;
        margin-top: 40px;
      }

      @media (max-width: 768px) {
        .photos-container {
          padding: 16px;
        }

        .photos-grid {
          grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
          gap: 12px;
        }
      }
    `,
  ],
})
export class PhotosStreamComponent implements OnInit, AfterViewInit {
  photos: Photo[] = [];
  isLoading = false;

  @ViewChild('scrollTrigger') scrollTrigger!: ElementRef;
  @ViewChild('photosGrid') photosGrid!: ElementRef;

  constructor(
    private photoService: PhotoService,
    private favoritesService: FavoritesService,
    private cdr: ChangeDetectorRef,
    private router: Router
  ) {
    this.favoritesService.getFavorites().subscribe(() => {
      this.cdr.markForCheck();
    });
  }

  ngOnInit(): void {
    this.loadInitialPhotos();
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      this.setupInfiniteScroll();
    }, 100);
  }

  private loadInitialPhotos(): void {
    this.loadPhotos();
  }

  private setupInfiniteScroll(): void {
    if (!this.scrollTrigger?.nativeElement) {
      console.warn('Scroll trigger element not found');
      return;
    }

    const scrollTriggerElement = this.scrollTrigger.nativeElement;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !this.isLoading) {
            this.loadPhotos();
          }
        });
      },
      {
        root: null,
        rootMargin: '100px',
        threshold: 0.01,
      }
    );

    observer.observe(scrollTriggerElement);

    // Check if trigger is already visible after setup
    const rect = scrollTriggerElement.getBoundingClientRect();
    const isVisible = rect.top < window.innerHeight + 100; // Account for rootMargin

    if (isVisible && !this.isLoading) {
      this.loadPhotos();
    }
  }

  private loadPhotos(): void {
    if (this.isLoading) return;

    this.isLoading = true;
    this.cdr.markForCheck();
    this.photoService.loadMorePhotos(12).subscribe(
      (newPhotos) => {
        this.photos.push(...newPhotos);
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      (error) => {
        console.error('Error loading photos:', error);
        this.isLoading = false;
        this.cdr.markForCheck();
      }
    );
  }

  addToFavorites(event: Event, photo: Photo): void {
    event.preventDefault();
    event.stopPropagation();
    this.favoritesService.addFavorite(photo);
    this.cdr.markForCheck();
  }

  isFavorite(photoId: string): boolean {
    return this.favoritesService.isFavorite(photoId);
  }

  toggleFavorite(event: Event, photo: Photo): void {
    event.stopPropagation();
    if (this.isFavorite(photo.id)) {
      this.favoritesService.removeFavorite(photo.id);
    } else {
      this.favoritesService.addFavorite(photo);
    }
    this.cdr.markForCheck();
  }

  navigateToPhoto(photoId: string): void {
    this.router.navigate(['/photos', photoId]);
  }
}
