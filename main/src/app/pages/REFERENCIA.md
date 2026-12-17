# Páginas de referencia

Las carpetas `ui-components/` y `extra/` contienen páginas de ejemplo de la
plantilla. **No tienen ruta ni entrada en el menú**: no aparecen en la app.

Sirven como referencia para copiar código al construir nuestras pantallas:

| Carpeta                     | Qué muestra                                          |
| --------------------------- | ---------------------------------------------------- |
| `ui-components/badge`       | Badges de Angular Material                           |
| `ui-components/chips`       | Chips (incluye entrada de chips con autocompletado)  |
| `ui-components/lists`       | Listas                                               |
| `ui-components/menu`        | Menús desplegables                                   |
| `ui-components/tooltips`    | Tooltips                                             |
| `ui-components/forms`       | Formularios (inputs, selects, checkboxes, radios...) |
| `ui-components/tables`      | Tablas con `mat-table`                               |
| `extra/icons`               | Catálogo de iconos Solar (iframe de iconify)         |
| `extra/sample-page`         | Página en blanco con la tarjeta base                 |

Como no están enlazadas, Angular no las compila: si se dejan de usar
dependencias o cambian APIs, podrían quedar desactualizadas.

Para ver una en el navegador, agrega temporalmente una ruta dentro de los
`children` de `FullComponent` en
`app.routes.ts`, por ejemplo:

```ts
{ path: 'demo/forms', loadComponent: () =>
    import('./pages/ui-components/forms/forms.component').then(m => m.AppFormsComponent) },
```
