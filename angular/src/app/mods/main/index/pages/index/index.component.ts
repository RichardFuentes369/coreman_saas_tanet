import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-mod-main-index',
  standalone: true,
  imports: [
    CommonModule, 
  ],
  templateUrl: './index.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./index.component.scss'] // Asegúrate que sea styleUrls (plural)
})
export class MainIndexComponent {
  // Puedes añadir lógica aquí para filtrar datos de la tabla si lo deseas
}