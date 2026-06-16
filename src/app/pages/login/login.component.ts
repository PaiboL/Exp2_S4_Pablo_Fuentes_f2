import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  correo = '';
  clave = '';
  mensaje = '';
  tipoMensaje: 'success' | 'danger' | '' = '';

  constructor(private auth: AuthService, private router: Router) {}

  ingresar(): void {
    const resultado = this.auth.login(this.correo, this.clave);
    this.mensaje = resultado.mensaje;
    this.tipoMensaje = resultado.ok ? 'success' : 'danger';
    if (resultado.ok) {
      this.router.navigate([this.auth.esAdmin ? '/admin' : '/catalogo']);
    }
  }

  usarCliente(): void {
    this.correo = 'cliente@ludoteca.cl';
    this.clave = 'Cliente123*';
  }

  usarAdmin(): void {
    this.correo = 'admin@ludoteca.cl';
    this.clave = 'Admin123*';
  }
}
