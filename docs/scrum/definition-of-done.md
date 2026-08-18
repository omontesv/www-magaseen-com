# MAGASEEN — Definition of Done

Una funcionalidad únicamente podrá considerarse DONE cuando cumpla todos los criterios aplicables definidos a continuación.

## 1. Funcionalidad

- Cumple los criterios de aceptación.
- El flujo principal funciona correctamente.
- Los estados alternativos están contemplados.
- Los estados vacíos están contemplados cuando corresponda.
- Los errores están gestionados.
- No existen funcionalidades parcialmente implementadas presentadas como terminadas.

## 2. TypeScript

- No existen errores TypeScript.
- No se utiliza `any` sin justificación técnica documentada.
- Las interfaces y tipos representan correctamente el dominio.
- No existen conversiones de tipos innecesarias.

## 3. Arquitectura

- Respeta la arquitectura establecida.
- Las responsabilidades se encuentran correctamente separadas.
- No existe lógica de negocio innecesaria dentro de componentes visuales.
- Las llamadas de red se realizan mediante la capa de servicios correspondiente.
- No existe duplicación relevante de lógica.

## 4. Código

- Los nombres son claros y consistentes.
- No existe código muerto.
- No existen imports sin utilizar.
- No existen console.log de depuración.
- No existen bloques comentados de código obsoleto.

## 5. UI

- Respeta el Design System.
- Los espaciados utilizan tokens cuando corresponde.
- Los colores utilizan tokens.
- Los componentes reutilizables existentes son utilizados antes de crear duplicados.
- Los estados hover, focus y disabled están contemplados.

## 6. Responsive

La funcionalidad debe revisarse como mínimo en:

- Mobile pequeño.
- Mobile estándar.
- Tablet.
- Laptop.
- Desktop.
- Desktop amplio.

No debe existir:

- Overflow horizontal accidental.
- Texto cortado.
- Elementos fuera del viewport.
- Controles imposibles de utilizar mediante touch.

## 7. Accesibilidad

- Los elementos interactivos son accesibles mediante teclado.
- Existe un focus visible.
- Las imágenes relevantes disponen de texto alternativo.
- Los botones utilizan elementos semánticos.
- Los formularios utilizan labels.
- La jerarquía de encabezados es coherente.

## 8. Calidad

Deben ejecutarse correctamente:

npm run lint

npm run build

Ambos comandos deben finalizar sin errores.

## 9. Navegador

La funcionalidad debe verificarse en navegadores modernos compatibles con el proyecto.

## 10. Consola

La consola del navegador debe permanecer libre de:

- Errores.
- Warnings generados por nuestra implementación.
- Requests fallidos inesperados.

## 11. Seguridad

- No existen secretos dentro del frontend.
- No existen claves privadas dentro del repositorio.
- Los datos recibidos externamente se validan cuando corresponde.
- No se confía en validaciones exclusivamente realizadas en el cliente.

## 12. Revisión

Antes de marcar una historia como DONE:

- Se revisan sus criterios de aceptación.
- Se realiza prueba funcional.
- Se comprueba que no rompió funcionalidades existentes.

## Resultado

Solamente los elementos que cumplan esta Definition of Done pueden formar parte de un Increment considerado terminado.