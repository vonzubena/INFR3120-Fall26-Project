import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { Auth } from '../../services/auth';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-main-nav',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './main-nav.html',
  styleUrl: './main-nav.css',
})
export class MainNav implements OnInit {

  loggedIn: boolean = false;

  constructor(private auth: Auth, private router: Router, private cdr: ChangeDetectorRef) {

    // Monitor the user's login status
    this.auth.loggedIn$.pipe(takeUntilDestroyed()).subscribe((status) => {
      this.loggedIn = status;
      this.cdr.markForCheck();
    });

  }

  ngOnInit() {

    // Check if the user is already logged in
    this.auth.checkStatus().subscribe({
      error: (err) => {
        console.log(err);
      }
    });

  }

  // Log out the user
  logout() {

    this.auth.logout().subscribe({
      next: () => {
        this.router.navigate(['/home']);
      },
      error: (err) => {
        alert('Logout failed. Please try again.');
      }
    });

  }

}