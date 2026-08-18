# MAGASEEN — Product Backlog

## Estados

- BACKLOG
- READY
- IN PROGRESS
- REVIEW
- DONE
- BLOCKED

## Prioridades

- P0 — Crítica
- P1 — Alta
- P2 — Media
- P3 — Baja

---

# EPIC-01 — Foundation & Architecture

## US-001 — Inicialización del proyecto
Como equipo de desarrollo quiero disponer de una base React + TypeScript correctamente configurada para construir el producto sobre una plataforma mantenible.

Prioridad: P0  
Estado: DONE

### Criterios de aceptación

- React funcionando correctamente.
- TypeScript habilitado.
- Vite configurado.
- ESLint funcionando.
- Build de producción exitoso.

---

## US-002 — Arquitectura frontend
Como equipo de desarrollo quiero una arquitectura modular para evitar acoplamiento y facilitar el crecimiento del sistema.

Prioridad: P0  
Estado: DONE

### Criterios de aceptación

- Separación entre app, pages, features, components y services.
- Alias de imports configurados.
- Providers centralizados.
- Routing centralizado.
- Arquitectura documentada.

---

## US-003 — Modelo de dominio
Como equipo de desarrollo quiero definir las entidades principales del e-commerce para mantener consistencia entre frontend, API y base de datos.

Prioridad: P0  
Estado: DONE

### Criterios de aceptación

- Product definido.
- ProductVariant definido.
- Category definida.
- Cart definido.
- Customer definido.
- Order definido.
- Payment definido.
- Validación Zod disponible.

---

# EPIC-02 — Design System

## US-010 — Design tokens
Como equipo quiero disponer de tokens visuales centralizados para mantener consistencia entre todas las interfaces.

Prioridad: P0  
Estado: DONE

---

## US-011 — Componentes fundamentales
Como usuario quiero una interfaz consistente y accesible en toda la tienda.

Prioridad: P0  
Estado: BACKLOG

### Alcance

- Container
- Button
- IconButton
- Input
- Badge
- Divider
- Spinner
- Modal
- Drawer

---

# EPIC-03 — Navigation & Layout

## US-020 — Layout principal
Como usuario quiero navegar consistentemente por MAGASEEN desde cualquier página.

Prioridad: P0  
Estado: BACKLOG

### Criterios de aceptación

- Header responsive.
- Navegación desktop.
- Navegación móvil.
- Área de contenido.
- Footer.
- Navegación accesible mediante teclado.

---

## US-021 — Buscador
Como usuario quiero buscar productos rápidamente.

Prioridad: P1  
Estado: BACKLOG

---

## US-022 — Acceso al carrito
Como usuario quiero consultar el contenido de mi carrito desde cualquier sección.

Prioridad: P0  
Estado: BACKLOG

---

# EPIC-04 — Home

## US-030 — Hero de marca
Como visitante quiero comprender rápidamente la identidad y propuesta de MAGASEEN.

Prioridad: P1  
Estado: BACKLOG

---

## US-031 — Servicios
Como visitante quiero conocer los servicios de maquila, diseño y estampado disponibles.

Prioridad: P1  
Estado: BACKLOG

---

## US-032 — Mercados y usos
Como visitante quiero conocer para qué industrias y proyectos trabaja MAGASEEN.

Prioridad: P2  
Estado: BACKLOG

---

# EPIC-05 — Catalog

## US-040 — Catálogo
Como usuario quiero visualizar productos disponibles para poder explorar la tienda.

Prioridad: P0  
Estado: BACKLOG

---

## US-041 — Categorías
Como usuario quiero filtrar productos por categoría.

Prioridad: P0  
Estado: BACKLOG

---

## US-042 — Product Card
Como usuario quiero identificar rápidamente nombre, imagen y precio de cada producto.

Prioridad: P0  
Estado: BACKLOG

---

# EPIC-06 — Product Detail

## US-050 — Ficha de producto
Como usuario quiero consultar información completa de un producto antes de comprarlo.

Prioridad: P0  
Estado: BACKLOG

---

## US-051 — Selección de talla
Como usuario quiero seleccionar una talla disponible.

Prioridad: P0  
Estado: BACKLOG

---

## US-052 — Selección de color
Como usuario quiero seleccionar el color del producto.

Prioridad: P0  
Estado: BACKLOG

---

## US-053 — Control de stock
Como usuario quiero conocer si una variante está disponible.

Prioridad: P0  
Estado: BACKLOG

---

# EPIC-07 — Favorites

## US-060 — Favoritos
Como usuario quiero guardar productos que me interesen.

Prioridad: P2  
Estado: BACKLOG

---

# EPIC-08 — Cart

## US-070 — Agregar producto
Como usuario quiero agregar una variante específica al carrito.

Prioridad: P0  
Estado: BACKLOG

---

## US-071 — Modificar cantidad
Como usuario quiero modificar la cantidad de los productos agregados.

Prioridad: P0  
Estado: BACKLOG

---

## US-072 — Eliminar producto
Como usuario quiero eliminar productos de mi carrito.

Prioridad: P0  
Estado: BACKLOG

---

## US-073 — Totales
Como usuario quiero visualizar correctamente subtotal, descuentos, envío y total.

Prioridad: P0  
Estado: BACKLOG

---

# EPIC-09 — Checkout

## US-080 — Datos del cliente
Como comprador quiero proporcionar mis datos para completar el pedido.

Prioridad: P0  
Estado: BACKLOG

---

## US-081 — Dirección de envío
Como comprador quiero registrar la dirección donde recibiré mi pedido.

Prioridad: P0  
Estado: BACKLOG

---

## US-082 — Confirmación del pedido
Como comprador quiero revisar mi pedido antes de realizar el pago.

Prioridad: P0  
Estado: BACKLOG

---

# EPIC-10 — Backend API

## US-100 — API de productos
Prioridad: P0  
Estado: BACKLOG

## US-101 — API de categorías
Prioridad: P0  
Estado: BACKLOG

## US-102 — API de inventario
Prioridad: P0  
Estado: BACKLOG

## US-103 — API de pedidos
Prioridad: P0  
Estado: BACKLOG

## US-104 — API de clientes
Prioridad: P1  
Estado: BACKLOG

---

# EPIC-11 — Database

## US-110 — Modelo relacional
Prioridad: P0  
Estado: BACKLOG

## US-111 — Productos y variantes
Prioridad: P0  
Estado: BACKLOG

## US-112 — Inventario
Prioridad: P0  
Estado: BACKLOG

## US-113 — Pedidos
Prioridad: P0  
Estado: BACKLOG

## US-114 — Clientes
Prioridad: P1  
Estado: BACKLOG

---

# EPIC-12 — Payments

## US-120 — Crear intención de pago
Prioridad: P0  
Estado: BACKLOG

## US-121 — Procesar confirmación
Prioridad: P0  
Estado: BACKLOG

## US-122 — Webhook
Prioridad: P0  
Estado: BACKLOG

## US-123 — Validación segura del pago
Prioridad: P0  
Estado: BACKLOG

---

# EPIC-13 — Administration

## US-130 — Gestión de productos
Prioridad: P1  
Estado: BACKLOG

## US-131 — Gestión de inventario
Prioridad: P1  
Estado: BACKLOG

## US-132 — Gestión de pedidos
Prioridad: P1  
Estado: BACKLOG

## US-133 — Gestión de categorías
Prioridad: P2  
Estado: BACKLOG

---

# EPIC-14 — Quality Assurance

## US-140 — Responsive testing
Prioridad: P0  
Estado: BACKLOG

## US-141 — Accessibility testing
Prioridad: P1  
Estado: BACKLOG

## US-142 — Performance testing
Prioridad: P1  
Estado: BACKLOG

## US-143 — SEO técnico
Prioridad: P1  
Estado: BACKLOG

## US-144 — Security review
Prioridad: P0  
Estado: BACKLOG

---

# EPIC-15 — Production

## US-150 — Preparación de producción
Prioridad: P0  
Estado: BACKLOG

## US-151 — Configuración de dominio
Prioridad: P0  
Estado: BACKLOG

## US-152 — Deployment
Prioridad: P0  
Estado: BACKLOG

## US-153 — Monitoreo inicial
Prioridad: P1  
Estado: BACKLOG