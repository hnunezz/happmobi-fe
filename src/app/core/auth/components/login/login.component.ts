import { Component, DestroyRef, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonComponent } from '@core';
import { LoginService } from '../../services/login.service';
import { Router } from '@angular/router';
import { catchError, of } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-login',
  imports: [ButtonComponent, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  private loginService = inject(LoginService);
  private router = inject(Router);
  private destroyRef = inject(DestroyRef);

  readonly form = new FormGroup({
    username: new FormControl('', [Validators.required]),
    password: new FormControl('', [Validators.required]),
  });

  onSubmit() {
    this.loginService
      .login()
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        catchError((res) => {
          if (res.status === 401) alert("Nem tenta!");
          return of(null);
        })
      )
      .subscribe(() => {
        this.router.navigate(['/']);
      });
  }
}
