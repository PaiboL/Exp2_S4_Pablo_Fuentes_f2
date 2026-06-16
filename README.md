# Ludoteca Central Angular - Semana 4

Migración del proyecto **Ludoteca Central** desde HTML, CSS, Bootstrap y JavaScript hacia Angular.

## Qué incluye

- Proyecto Angular standalone.
- Bootstrap configurado en `angular.json`.
- Componentes para inicio, catálogo, categorías, detalle, login, registro, recuperar contraseña, perfil, carrito, compras y administración.
- Rutas con `routerLink`, `router-outlet` y ruta dinámica `/producto/:id`.
- Datos TypeScript para productos y usuarios.
- Servicios para autenticación, productos, validaciones y carrito.
- Uso de `*ngIf`, `*ngFor`, `[(ngModel)]`, `@Input()` y `@Output()`.
- Roles simulados: cliente y administrador.
- `localStorage` y `sessionStorage` solo como simulación FrontEnd.

## Instalación

```bash
npm install --registry=https://registry.npmjs.org/ --fetch-timeout=120000 --fetch-retries=5
```

## Ejecución

```bash
ng serve -o
```

## Cuentas demo

Administrador:

```text
admin@ludoteca.cl
Admin123*
```

Cliente:

```text
cliente@ludoteca.cl
Cliente123*
```

