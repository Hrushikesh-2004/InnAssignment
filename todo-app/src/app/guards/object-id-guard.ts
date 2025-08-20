import { CanActivateFn, GuardResult, MaybeAsync, RouterStateSnapshot } from '@angular/router';
import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, Router } from '@angular/router';
import { Api } from '../api';

@Injectable({providedIn: 'root'})
export class ObjectIdGuard implements CanActivate{
  constructor(
    private router: Router,
    private serviceApi: Api
  ){}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    const id = route.paramMap.get('id');

    if(id && /^[a-fA-F0-9]{24}$/.test(id)){
      const user = this.serviceApi.getOneHelper(id);
      return true;
    }

    this.router.navigate(['not-found']);
    return false;
  }
}