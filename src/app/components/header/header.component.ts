import { CommonModule } from "@angular/common";
import { Component, OnInit } from "@angular/core";
import { MatButtonModule } from "@angular/material/button";
import { MatToolbarModule } from "@angular/material/toolbar";
import { Router, RouterModule } from "@angular/router";

@Component({
  selector: "app-header",
  standalone: true,
  imports: [CommonModule, RouterModule, MatToolbarModule, MatButtonModule],
  template: `
    <mat-toolbar color="primary" class="header">
      <div class="header-container">
        <h1 class="title">📷 Photo Library</h1>
        <nav class="nav-buttons">
          <button
            mat-raised-button
            [class.active]="isPhotosRoute"
            (click)="navigateToPhotos()"
            class="nav-btn photos-btn"
            [attr.aria-current]="isPhotosRoute ? 'page' : 'false'"
          >
            Photos
          </button>
          <button
            mat-raised-button
            [class.active]="isFavoritesRoute"
            (click)="navigateToFavorites()"
            class="nav-btn favorites-btn"
            [attr.aria-current]="isFavoritesRoute ? 'page' : 'false'"
          >
            Favorites
          </button>
        </nav>
      </div>
    </mat-toolbar>
  `,
  styles: [
    `
      .header {
        padding: 0 20px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      }

      .header-container {
        width: 100%;
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 20px;
      }

      .title {
        margin: 0;
        font-size: 24px;
        font-weight: 300;
        letter-spacing: 0.5px;
        flex: 1;
      }

      .nav-buttons {
        display: flex;
        gap: 12px;
      }

      .nav-btn {
        position: relative;
        padding: 8px 16px;
        font-size: 14px;
        font-weight: 500;
        text-transform: uppercase;
        letter-spacing: 0.5px;
        background-color: rgba(255, 255, 255, 0.15);
        color: white;
        transition: all 0.3s ease;
        border-bottom: 3px solid transparent;

        &:hover {
          background-color: rgba(255, 255, 255, 0.25);
          transform: translateY(-2px);
        }

        &.active {
          background-color: rgba(255, 255, 255, 0.3);
          border-bottom-color: white;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        }

        &:focus {
          outline: 2px solid rgba(255, 255, 255, 0.8);
          outline-offset: 2px;
        }
      }

      @media (max-width: 600px) {
        .header {
          padding: 0 12px;
        }

        .header-container {
          flex-direction: column;
          gap: 12px;
        }

        .title {
          font-size: 20px;
        }

        .nav-buttons {
          width: 100%;
          gap: 8px;
        }

        .nav-btn {
          flex: 1;
          padding: 10px 8px;
          font-size: 12px;
        }
      }
    `,
  ],
})
export class HeaderComponent implements OnInit {
  isPhotosRoute = false;
  isFavoritesRoute = false;

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.updateActiveRoute();
    this.router.events.subscribe(() => {
      this.updateActiveRoute();
    });
  }

  private updateActiveRoute(): void {
    this.isPhotosRoute = this.router.url === "/";
    this.isFavoritesRoute = this.router.url.startsWith("/favorites");
  }

  navigateToPhotos(): void {
    this.router.navigate(["/"]);
  }

  navigateToFavorites(): void {
    this.router.navigate(["/favorites"]);
  }
}
