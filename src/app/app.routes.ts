import { Routes } from "@angular/router";
import { FavoritesComponent } from "./components/favorites/favorites.component";
import { PhotoDetailComponent } from "./components/photo-detail/photo-detail.component";
import { PhotosStreamComponent } from "./components/photos-stream/photos-stream.component";

export const routes: Routes = [
  { path: "", component: PhotosStreamComponent },
  { path: "favorites", component: FavoritesComponent },
  { path: "photos/:id", component: PhotoDetailComponent },
  { path: "**", redirectTo: "" },
];
