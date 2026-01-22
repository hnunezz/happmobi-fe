import { inject } from '@angular/core';
import { CanActivateFn, RedirectCommand, Router } from '@angular/router';
import { LoginService } from '../services/login.service';

export const AuthGuard: CanActivateFn = () => {
  const loginService = inject(LoginService);
  const router = inject(Router);

  if (loginService.hasAuthenticated()) return true;

  const loginPath = router.parseUrl('/auth');
  return new RedirectCommand(loginPath);
};
