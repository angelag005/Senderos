import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { Favoritos } from '../servicios/favoritos';

export const favoritosGuard: CanActivateFn = () => {
  const favoritos = inject(Favoritos);
  return favoritos.total() > 0 || inject(Router).createUrlTree(['/senderos']);
};
