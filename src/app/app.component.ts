import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SearchEngineComponent } from "./components/search/search.component";
import { NavbarComponent } from "./components/navbar/navbar.component";
import { FooterComponent } from "./components/footer/footer.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SearchEngineComponent, NavbarComponent, FooterComponent],
  template: `
    <app-navbar />
    <app-search-engine />
    <app-footer />

    <router-outlet />
  `,
  styles: [],
})
export class AppComponent {

}
