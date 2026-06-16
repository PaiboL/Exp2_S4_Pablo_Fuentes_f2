import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Usuario } from '../../models/usuario.model';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './perfil.component.html',
  styleUrl: './perfil.component.css'
})
export class PerfilComponent implements OnInit {
  usuario?: Usuario;
  mensaje = '';

  constructor(public auth: AuthService) {}

  ngOnInit(): void {
    const actual = this.auth.obtenerUsuarioActualCompleto();
    this.usuario = actual ? { ...actual } : undefined;
  }

  guardar(): void {
    if (!this.usuario) return;
    const resultado = this.auth.actualizarPerfil({
      nombreCompleto: this.usuario.nombreCompleto,
      nombreUsuario: this.usuario.nombreUsuario,
      direccion: this.usuario.direccion,
      fechaNacimiento: this.usuario.fechaNacimiento
    });
    this.mensaje = resultado.mensaje;
  }
}
