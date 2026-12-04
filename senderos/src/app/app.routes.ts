import { Routes } from '@angular/router';
import { Inicio } from './paginas/inicio/inicio';
import { ListaSenderos } from './paginas/lista-senderos/lista-senderos';
import { DetalleSendero } from './paginas/detalle-sendero/detalle-sendero';
import { Resumen } from './paginas/detalle-sendero/resumen/resumen';
import { MisFavoritos } from './paginas/favoritos/favoritos';
import { Login } from './paginas/login/login';
import { GuiaSeguridad } from './paginas/guia-seguridad/guia-seguridad';
import { Acerca } from './paginas/acerca/acerca';
import { Contacto } from './paginas/contacto/contacto';
import { NoEncontrada } from './paginas/no-encontrada/no-encontrada';
import { Mapa3d } from './paginas/mapa-3d/mapa-3d';
import { sesionGuard } from './guards/sesion-guard';
import { betaGuard } from './guards/beta-guard';
import { favoritosGuard } from './guards/favoritos-guard';
import { puedeSalirGuard } from './guards/puede-salir';
import { senderoResolver } from './resolvers/sendero.resolver';

export const routes: Routes = [
  { path: '', component: Inicio, title: 'Inicio · Senderos' },
  { path: 'senderos', component: ListaSenderos, title: 'Senderos', canActivate: [] },
  {
    path: 'senderos/:id', component: DetalleSendero, title: 'Detalle del sendero',
    resolve: { sendero: senderoResolver },
    children: [
      { path: '', redirectTo: 'resumen', pathMatch: 'full' },
      { path: 'resumen', component: Resumen, title: 'Resumen' },
      { path: 'opiniones', loadComponent: () => import('./paginas/detalle-sendero/opiniones/opiniones') },
      { path: 'fotos', loadComponent: () => import('./paginas/detalle-sendero/fotos/fotos') },
      { path: 'planear', loadComponent: () => import('./paginas/detalle-sendero/planear/planear').then(m => m.Planear), canDeactivate: [puedeSalirGuard] }
    ]
  },
  { path: 'favoritos', component: MisFavoritos, canActivate: [favoritosGuard], title: 'Mis favoritos' },
  { path: 'login', component: Login, title: 'Acceso para guías' },
  { path: 'admin', canActivate: [sesionGuard], loadChildren: () => import('./admin/admin.routes'), title: 'Panel de guías' },
  { path: 'guia', component: GuiaSeguridad, title: 'Guía de seguridad' },
  { path: 'ayuda', redirectTo: 'guia', pathMatch: 'full' },
  { path: 'acerca', component: Acerca, title: 'Acerca del club' },
  { path: 'contacto', component: Contacto, title: 'Contacto' },
  { path: 'mapa-3d', component: Mapa3d, canMatch: [betaGuard], title: 'Mapa 3D beta' },
  { path: 'inicio', redirectTo: '', pathMatch: 'full' },
  { path: '**', component: NoEncontrada, title: 'Página no encontrada' }
];
