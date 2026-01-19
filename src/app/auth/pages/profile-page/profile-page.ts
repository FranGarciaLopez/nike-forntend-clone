import { Component, OnInit, AfterViewInit, PLATFORM_ID, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { HttpClient } from '@angular/common/http';
import { Router, RouterLink } from '@angular/router';

interface UserProfile {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  gender: string;
  image: string;
  phone?: string;
  birthDate?: string;
}

interface UserPost {
  id: number;
  title: string;
  body: string;
  tags: string[];
  reactions: {
    likes: number;
    dislikes: number;
  };
  views: number;
  userId: number;
}

@Component({
  selector: 'app-profile-page',
  imports: [CommonModule, RouterLink],
  templateUrl: './profile-page.html',
  styleUrl: './profile-page.scss',
})
export class ProfilePage implements OnInit, AfterViewInit {
  user: UserProfile | null = null;
  userPosts: UserPost[] = [];
  loading = true;
  private platformId = inject(PLATFORM_ID);
  private isBrowser = isPlatformBrowser(this.platformId);

  constructor(
    private authService: AuthService,
    private http: HttpClient,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) { }

  // Get unique interests from user posts tags
  get userInterests(): string[] {
    const allTags = this.userPosts.flatMap(post => post.tags);
    return [...new Set(allTags)];
  }

  ngOnInit(): void {
    // Don't do anything on server
    if (!this.isBrowser) {
      this.loading = false;
      return;
    }
  }

  ngAfterViewInit(): void {
    if (!this.isBrowser) {
      return;
    }

    const token = this.authService.getToken();
    
    if (!token) {
      this.router.navigate(['/login']);
      return;
    }

    // Fetch current user data using the token
    this.http
      .get<UserProfile>('https://dummyjson.com/auth/me', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .subscribe({
        next: (data) => {
          this.user = data;
          this.loading = false;
          this.cdr.detectChanges();
          
          // Fetch user's posts (interests/activity)
          this.fetchUserPosts(data.id);
        },
        error: (err) => {
          this.loading = false;
          this.cdr.detectChanges();
          // If token is invalid, logout and redirect
          if (err.status === 401) {
            this.authService.logout();
            this.router.navigate(['/login']);
          }
        },
      });
  }

  fetchUserPosts(userId: number): void {
    this.http
      .get<{ posts: UserPost[] }>(`https://dummyjson.com/posts/user/${userId}`)
      .subscribe({
        next: (response) => {
          this.userPosts = response.posts;
          this.cdr.detectChanges();
        },
        error: (err) => {
          throw new Error('Failed to fetch user posts');
        },
      });
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
