import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-recuperar',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './recuperar.component.html',
  styleUrl: './recuperar.component.css'
})
export class RecuperarComponent {
  correo = '';
  nuevaClave = '';
  repetirClave = '';
  mensaje = '';
  errores: string[] = [];
  tipoMensaje: 'success' | 'danger' | '' = '';

  constructor(private auth: AuthService) {}

  recuperar(): void {
    if (this.nuevaClave !== this.repetirClave) {
      this.mensaje = 'Las contraseñas deben coincidir.';
      this.tipoMensaje = 'danger';
      this.errores = [];
      return;
    }
    const resultado = this.auth.recuperar(this.correo, this.nuevaClave);
    this.mensaje = resultado.mensaje;
    this.errores = resultado.errores || [];
    this.tipoMensaje = resultado.ok ? 'success' : 'danger';
  }
}
