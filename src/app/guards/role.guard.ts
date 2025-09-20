import { inject } from '@angular/core';
import { CanActivateFn, Router, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { AuthService, UserRole } from '../services/auth.service';

export const roleGuard: CanActivateFn = (route: ActivatedRouteSnapshot, state: RouterStateSnapshot) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const required = route.data['role'] as UserRole | UserRole[] | undefined;
  const user = auth.user();

  if(!user){
    router.navigate(['/login'], { queryParams: { returnUrl: state.url }});
    return false;
  }
  if(!required) return true;
  const requiredArr = Array.isArray(required)? required : [required];
  const ok = requiredArr.includes(user.role);
  if(!ok){
    // Basic redirect logic
    if(user.role==='admin') router.navigate(['/admin']);
    else if(user.role==='agent') router.navigate(['/agent']);
    else router.navigate(['/account']);
  }
  return ok;
};
