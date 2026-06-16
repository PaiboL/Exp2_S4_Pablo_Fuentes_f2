import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ValidacionesService {
  validarTexto(valor: string, minimo = 2): boolean {
    return valor.trim().length >= minimo;
  }

  validarCorreo(correo: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo.trim());
  }

  validarEdadMinima(fechaNacimiento: string, edadMinima = 13): boolean {
    if (!fechaNacimiento) return false;
    const nacimiento = new Date(fechaNacimiento);
    const hoy = new Date();
    let edad = hoy.getFullYear() - nacimiento.getFullYear();
    const mes = hoy.getMonth() - nacimiento.getMonth();
    if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) edad--;
    return edad >= edadMinima;
  }

  validarClave(clave: string): string[] {
    const errores: string[] = [];
    if (clave.length < 8) errores.push('Debe tener mínimo 8 caracteres.');
    if (clave.length > 18) errores.push('Debe tener máximo 18 caracteres.');
    if (!/[A-Z]/.test(clave)) errores.push('Debe incluir al menos una letra mayúscula.');
    if (!/[a-z]/.test(clave)) errores.push('Debe incluir al menos una letra minúscula.');
    if (!/[0-9]/.test(clave)) errores.push('Debe incluir al menos un número.');
    if (!/[!@#$%^&*(),.?":{}|<>_\-+=]/.test(clave)) errores.push('Debe incluir al menos un carácter especial.');
    return errores;
  }

  validarNumeroPositivo(valor: number | string, permiteCero = false): boolean {
    const numero = Number(valor);
    if (Number.isNaN(numero)) return false;
    return permiteCero ? numero >= 0 : numero > 0;
  }
}
