import { ChangeDetectionStrategy, Component } from '@angular/core';
@Component({
  standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<header><span class="etiqueta">Antes de salir</span><h1>Guía de seguridad</h1><p>Una caminata segura empieza antes de dar el primer paso.</p></header>
    <div class="grid"><article class="panel"><h2>💧 Lleva agua</h2><p>Calcula el agua según la duración, el clima y la dificultad del recorrido.</p></article>
    <article class="panel"><h2>🌦️ Revisa el clima</h2><p>Consulta el pronóstico y lleva ropa adecuada para lluvia, frío y cambios bruscos.</p></article>
    <article class="panel"><h2>📍 Avisa tu ruta</h2><p>Comparte el recorrido, la hora estimada de regreso y un contacto de emergencia.</p></article></div>`
})
export class GuiaSeguridad {}
