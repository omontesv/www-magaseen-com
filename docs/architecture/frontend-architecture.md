# MAGASEEN — Frontend Architecture

## Stack

- React
- TypeScript
- Vite
- React Router
- TanStack Query
- Zod
- CSS Modules
- React Icons

## Principios

La arquitectura se basa en:

- Separation of Concerns.
- Single Responsibility.
- Feature-oriented architecture.
- Reusable UI components.
- API-first integration.
- Strong typing.
- Mobile-first responsive design.

## Capas

### App

Responsable de:

- Inicialización.
- Providers.
- Routing.
- Configuración global.

### Pages

Representan puntos de entrada correspondientes a rutas.

Una Page debe principalmente componer features y layouts.

### Features

Contienen funcionalidades relacionadas con el dominio.

Ejemplos:

- products
- cart
- checkout
- favorites
- search

### Components

Contiene piezas reutilizables independientes del dominio.

#### UI

Componentes fundamentales del Design System.

#### Common

Componentes reutilizables de aplicación.

### Layouts

Definen estructuras de página compartidas.

Ejemplos:

- StoreLayout
- CheckoutLayout

### Services

Integración con infraestructura externa.

Ejemplos:

- HTTP API
- local storage

### Types

Representación TypeScript del dominio.

### Schemas

Validación runtime.

### Utils

Funciones puras y reutilizables.

## Dirección de dependencias

Una dependencia debe avanzar hacia capas más genéricas cuando sea posible.

Pages
↓
Features
↓
Components
↓
Services / Types / Utils

Los componentes genéricos no deben depender de features específicas.

Ejemplo incorrecto:

Button
→ Cart

Ejemplo correcto:

Cart
→ Button

## Server State

Será gestionado principalmente mediante TanStack Query.

Ejemplos:

- Products.
- Categories.
- Inventory.
- Orders.
- Customer data.

## Client State

Se utilizará para información local de interfaz.

Ejemplos:

- Drawer abierto.
- Modal activo.
- Selección temporal.
- Estado local del carrito cuando corresponda.

## Networking

Las llamadas HTTP deben pasar por la capa de API.

No se permiten fetch distribuidos arbitrariamente en componentes.

## Validation

Los datos externos deberán ser considerados no confiables hasta ser validados cuando corresponda.

Zod será utilizado para esquemas runtime.

## Styling

La aplicación utilizará:

- Design tokens.
- CSS Modules.
- Responsive mobile-first.
- Component scoped styles.

## Seguridad

El frontend nunca contendrá:

- API secrets.
- Private payment keys.
- Database credentials.

Las operaciones sensibles serán responsabilidad del backend.

## Escalabilidad

La arquitectura está diseñada para permitir crecimiento hacia:

- Administración.
- Autenticación.
- Promociones.
- Inventario.
- Analítica.
- CMS.
- Integraciones comerciales.