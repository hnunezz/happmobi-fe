import { computed, Injectable, signal } from '@angular/core';
import { IUser } from '../../shared';
import { Observable, of, switchMap, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoginService {
  readonly currentUser = signal<IUser | null>(null);

  hasAuthenticated = computed(() => this.currentUser());

  login(): Observable<IUser> {
    return of({ token: 'sccp-corinthians-token' })
      .pipe(
        tap({ next: ({ token }) => localStorage.setItem('token', token) }),
        switchMap(({ token }) => this.getUser(token)),
        tap({ next: (user) => this.currentUser.set(user) }));
  }

  private getUser(token: string): Observable<IUser> {
    // Token é setado por interceptor mas sei que vcs irão perdoar :)
    // console.log(token);
    return of({ username: 'Henrique Nunes', password: 'admin' });
  }
}
