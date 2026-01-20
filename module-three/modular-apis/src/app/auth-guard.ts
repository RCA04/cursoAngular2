import { CanActivateFn, Router } from '@angular/router';
import { inject, Inject } from '@angular/core';
import { Authgoogle } from './authgoogle';
import { Profile } from './landingpage/profile.module';

export const authGuard: CanActivateFn = (route, state) => {
  
  const loginService: Authgoogle = inject(Authgoogle);
  const router : Router = inject(Router);
  
  const loggedProfile : Profile = loginService.getLoggedProfile();

  if(loggedProfile){
    return true;
  }

  router.navigate([''])

  return false;
};
