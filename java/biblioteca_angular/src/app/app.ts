import { Component, inject } from "@angular/core";
import { Location } from "@angular/common";
import { RouterLink, RouterLinkActive, RouterOutlet } from "@angular/router";
@Component({
  selector: "app-root",
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: "./app.html",
  styleUrl: "./app.css",
})
export class App {
  private readonly location = inject(Location);
  volver(): void {
    this.location.back();
  }
}
