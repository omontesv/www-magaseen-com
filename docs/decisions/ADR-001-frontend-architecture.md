# ADR-001 — Arquitectura Frontend

Status: Accepted

## Context

MAGASEEN requiere una aplicación de comercio electrónico que comenzará con catálogo, productos, carrito y checkout, pero debe poder crecer hacia administración, inventario, usuarios, pagos y nuevas funcionalidades.

Una arquitectura centrada únicamente en páginas o componentes podría generar alto acoplamiento al aumentar el tamaño del proyecto.

## Decision

Se utilizará una arquitectura híbrida basada en:

- Layers.
- Features.
- Componentes reutilizables.
- Tipado fuerte.
- Server state separado del client state.

La aplicación utilizará React + TypeScript sobre Vite.

Las funcionalidades de negocio se organizarán principalmente dentro de `features`.

Los componentes independientes del dominio se encontrarán en `components`.

Las páginas funcionarán principalmente como compositores.

## Consequences

### Positive

- Mayor escalabilidad.
- Menor acoplamiento.
- Mayor reutilización.
- Mejor mantenibilidad.
- Facilita pruebas.
- Facilita trabajo futuro de múltiples desarrolladores.

### Negative

- Mayor estructura inicial.
- Más archivos.
- Mayor disciplina requerida.

## Alternatives considered

### Organización exclusivamente por tipo de archivo

Rechazada porque puede generar carpetas globales demasiado grandes conforme aumenta el proyecto.

### Toda la lógica en páginas

Rechazada por alto acoplamiento y baja reutilización.

### Arquitectura completamente domain-driven desde el inicio

No seleccionada debido a que añadiría complejidad innecesaria para el tamaño actual del producto.

## Result

Accepted.