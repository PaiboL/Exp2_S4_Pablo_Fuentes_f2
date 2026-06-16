import { CommonModule, CurrencyPipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CATEGORIAS } from '../../data/productos.data';
import { Compra } from '../../models/compra.model';
import { CategoriaProducto, Producto } from '../../models/producto.model';
import { RolUsuario, Usuario } from '../../models/usuario.model';
import { AuthService } from '../../services/auth.service';
import { CarritoService } from '../../services/carrito.service';
import { ProductosService } from '../../services/productos.service';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule, CurrencyPipe],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css'
})
export class AdminComponent implements OnInit {
  productos: Producto[] = [];
  usuarios: Usuario[] = [];
  compras: Compra[] = [];
  categorias = CATEGORIAS;
  mensaje = '';

  formProducto: Producto = this.nuevoProducto();

  constructor(
    public auth: AuthService,
    private productosService: ProductosService,
    private carritoService: CarritoService
  ) {}

  ngOnInit(): void {
    this.refrescar();
  }

  get totalStock(): number { return this.productos.reduce((total, producto) => total + producto.stock, 0); }
  get totalVentas(): number { return this.compras.reduce((total, compra) => total + compra.total, 0); }

  editar(producto: Producto): void {
    this.formProducto = { ...producto };
  }

  guardarProducto(): void {
    this.productosService.guardarProducto({ ...this.formProducto, id: this.formProducto.id || Date.now() });
    this.mensaje = 'Producto guardado correctamente.';
    this.formProducto = this.nuevoProducto();
    this.refrescar();
  }

  eliminarProducto(id: number): void {
    this.productosService.eliminarProducto(id);
    this.mensaje = 'Producto eliminado correctamente.';
    this.refrescar();
  }

  restaurarProductos(): void {
    this.productosService.restaurarProductos();
    this.mensaje = 'Productos restaurados a la base original.';
    this.refrescar();
  }

  cambiarRol(usuario: Usuario, rol: RolUsuario): void {
    this.auth.cambiarRolUsuario(usuario.id, rol);
    this.refrescar();
  }

  eliminarUsuario(usuario: Usuario): void {
    const ok = this.auth.eliminarUsuario(usuario.id);
    this.mensaje = ok ? 'Usuario eliminado correctamente.' : 'No puedes eliminar el usuario de la sesión activa.';
    this.refrescar();
  }

  restaurarUsuarios(): void {
    this.auth.restaurarUsuarios();
    this.mensaje = 'Usuarios demo restaurados.';
    this.refrescar();
  }

  private refrescar(): void {
    this.productos = this.productosService.obtenerProductos();
    this.usuarios = this.auth.obtenerUsuarios();
    this.compras = this.carritoService.obtenerTodasLasCompras();
  }

  private nuevoProducto(): Producto {
    return {
      id: 0,
      nombre: '',
      categoria: 'Estrategia' as CategoriaProducto,
      precio: 0,
      descuento: false,
      stock: 0,
      imagen: 'assets/img/catan.jpg',
      descripcion: '',
      edad: '8+',
      jugadores: '2 a 4',
      duracion: '30 min'
    };
  }
}
