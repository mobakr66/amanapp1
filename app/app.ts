import { Component, OnInit, signal } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App implements OnInit {
  showHeader: boolean = true;
  private pathsToHideHeader = ['/admin', '/products'];

  constructor(private router: Router) { }

  ngOnInit() {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        // Set showHeader to false if the URL starts with any of the paths in the array.
        this.showHeader = !this.pathsToHideHeader.some(path => event.url.startsWith(path));
      });
  }
  protected readonly title = signal('my-app');
}
