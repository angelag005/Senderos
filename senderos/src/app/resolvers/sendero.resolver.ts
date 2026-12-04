import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { Catalogo } from '../servicios/catalogo';
import { Sendero } from '../modelos/sendero';

export const senderoResolver: ResolveFn<Sendero> = route => {
  const catalogo = inject(Catalogo);
  const router = inject(Router);
  const id = route.paramMap.get('id') ?? '';
  const sendero = catalogo.obtener(id);

  if (!sendero) {
    return new RedirectCommand(router.parseUrl('/no-encontrada'));
  }

  return sendero;
};
