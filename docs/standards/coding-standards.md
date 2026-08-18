# MAGASEEN — Coding Standards

## Components

PascalCase.

Examples:

ProductCard.tsx
StoreHeader.tsx
CartDrawer.tsx

## Hooks

camelCase comenzando con `use`.

Examples:

useCart.ts
useProducts.ts
useBreakpoint.ts

## Utilities

camelCase.

Examples:

formatCurrency.ts
calculateSubtotal.ts

## Types

PascalCase.

Examples:

Product
ProductVariant
OrderStatus

## Constants

UPPER_SNAKE_CASE para constantes globales.

Examples:

APP_NAME
MAX_CART_QUANTITY

## CSS Modules

ComponentName.module.css

## Boolean variables

Utilizar nombres descriptivos.

Examples:

isLoading
isOpen
isDisabled
hasStock
canCheckout

Evitar:

flag
value
check

## Functions

Los nombres deben describir acciones.

Examples:

calculateCartTotal
formatProductPrice
validatePostalCode

## Imports

Preferir alias:

@/components
@/features
@/services
@/types

Evitar rutas relativas profundas.

## Components

Los componentes deben:

- Tener una responsabilidad clara.
- Ser pequeños cuando sea razonable.
- Evitar lógica de negocio compleja.
- Recibir dependencias explícitamente mediante props cuando corresponda.

## TypeScript

Evitar `any`.

Preferir `unknown` cuando un tipo externo todavía no es conocido.

Utilizar `type` o `interface` consistentemente con el propósito del modelo.

## Comments

Los comentarios deben explicar el porqué, no repetir qué hace el código.