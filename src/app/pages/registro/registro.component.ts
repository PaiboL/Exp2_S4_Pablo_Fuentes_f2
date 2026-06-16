import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './registro.component.html',
  styleUrl: './registro.component.css'
})
export class RegistroComponent {
  formulario = {
    nombreCompleto: '',
    nombreUsuario: '',
    correo: '',
    fechaNacimiento: '',
    direccion: '',
    clave: '',
    repetirClave: ''
  };

  mensaje = '';
  errores: string[] = [];
  tipoMensaje: 'success' | 'danger' | '' = '';

  constructor(private auth: AuthService, private router: Router) {}

  registrar(): void {
    this.errores = [];
    if (this.formulario.clave !== this.formulario.repetirClave) {
      this.errores = ['Las contraseñas deben coincidir.'];
      this.mensaje = 'Revisa los datos del formulario.';
      this.tipoMensaje = 'danger';
      return;
    }

    const resultado = this.auth.registrar({
      nombreCompleto: this.formulario.nombreCompleto,
      nombreUsuario: this.formulario.nombreUsuario,
      correo: this.formulario.correo,
      clave: this.formulario.clave,
      fechaNacimiento: this.formulario.fechaNacimiento,
      direccion: this.formulario.direccion
    });

    this.mensaje = resultado.mensaje;
    this.errores = resultado.errores || [];
    this.tipoMensaje = resultado.ok ? 'success' : 'danger';

    if (resultado.ok) {
      this.limpiar();
      setTimeout(() => this.router.navigate(['/login']), 900);
    }
  }

  limpiar(): void {
    this.formulario = {
      nombreCompleto: '',
      nombreUsuario: '',
      correo: '',
      fechaNacimiento: '',
      direccion: '',
      clave: '',
      repetirClave: ''
    };
  }
}
