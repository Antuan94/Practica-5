# Design Spec — The Chosen · Registro y Autenticación

> Documento de referencia de diseño para mantener coherencia visual en las
> páginas de registro y login. Hereda la identidad de la web anterior de
> *The Chosen* (estética "paneles de manga": tinta, papel, acento bermellón).

## 1. Objetivo

- **Proyecto**: Sistema web de registro y autenticación.
- **Temática**: Serie *The Chosen*.
- **Páginas**: `registro.html` y `login.html`.
- **Coherencia**: misma paleta, tipografía, componentes y tono visual que la
  página anterior.

## 2. Paleta de colores

| Token | Valor | Uso |
|---|---|---|
| `--color-ink` | `#151218` | Fondo principal, texto sobre papel, header/footer |
| `--color-papel` | `#f8f3e9` | Fondo de tarjetas/paneles, texto sobre oscuro |
| `--color-rojo` | `#c8102e` | Acento principal, CTAs, foco, enlaces destacados |
| `--color-rojo-oscuro` | `#9b0c24` | Hover/active del acento |
| `--color-gris` | `#5c5a63` | Texto secundario, placeholders, ayuda |
| `--color-borde` | `#2a2530` | Bordes de campos y tarjetas |
| `--color-error` | `#b3261e` | Mensajes y bordes de error |
| `--color-error-fondo` | `#fdecea` | Fondo suave de error |
| `--color-exito` | `#1f7a3d` | Mensajes de éxito |
| `--color-exito-fondo` | `#edf7f0` | Fondo suave de éxito |
| `--color-deshabilitado` | `#b8b2a7` | Elementos deshabilitados |

**Contraste**: texto principal mínimo 4.5:1. El rojo se usa para interacción y
énfasis, no para bloques largos de texto sobre fondo claro.

## 3. Tipografía

- **Titulares**: `Cinzel`, serif (500/600/700) — tono épico.
- **Cuerpo/UI**: `Roboto`, sans-serif (400/500/700).
- **Etiquetas técnicas/panel**: `Courier New`, monospace (uso puntual).

| Token | Tamaño | Uso |
|---|---:|---|
| `--texto-xs` | `0.8rem` | Ayuda, errores, meta |
| `--texto-sm` | `0.9rem` | Labels, botones, nav |
| `--texto-md` | `1rem` | Cuerpo, inputs |
| `--texto-lg` | `1.25rem` | Subtítulos |
| `--texto-xl` | `1.75rem` | Título de tarjeta |
| `--texto-2xl` | `2.5rem` | Título de página |

Jerarquía: H1 título de página, H2 título de formulario, labels en mayúsculas
pequeñas/semibold, texto de ayuda en `--texto-xs`.

## 4. Espaciado, tamaños y layout

- **Base**: `1rem = 16px`.
- **Espaciado**: `--espacio-xs: .5rem`, `--sm: 1rem`, `--md: 1.5rem`,
  `--lg: 2.5rem`, `--xl: 4rem`.
- **Contenedor**: `width: min(100% - 2rem, 1200px)`.
- **Tarjeta de formulario**: ancho máximo `560px`, padding `2rem`, borde `3px`.
- **Campos**: altura mínima `48px`, padding `0.85rem 1rem`, radio `4px`.
- **Botones**: altura mínima `48px`, padding horizontal `1.5rem`.
- Layout principal: flex/grid centrado; en escritorio la tarjeta se muestra sobre
  fondo con imagen temática y overlay oscuro.

## 5. Bordes, radios y sombras

- **Radio pequeño**: `4px` (inputs, botones).
- **Radio tarjeta**: `8px`.
- **Borde estándar**: `2px solid var(--color-borde)`.
- **Borde manga/panel**: `3px solid var(--color-ink)`.
- **Sombra tarjeta**: `10px 10px 0 rgba(200, 16, 46, 0.75)` (estilo cómic).
- **Sombra suave**: `0 12px 30px rgba(21, 18, 24, 0.25)` para elevación.

## 6. Botones

| Variante | Fondo | Texto | Borde | Uso |
|---|---|---|---|---|
| Primario | `--color-rojo` | papel | `2px` rojo oscuro | Enviar registro/login |
| Secundario | transparente | papel/ink | `2px` actual | Acciones secundarias |
| Icono | transparente | gris/ink | sin borde | Mostrar/ocultar contraseña |

**Estados**:
- **Normal**: colores base, cursor pointer.
- **Hover**: primario pasa a `--color-rojo-oscuro`; icono cambia a rojo.
- **Focus visible**: `outline: 3px solid var(--color-rojo); outline-offset: 2px`.
- **Active**: ligera traslación `translateY(1px)`.
- **Disabled**: fondo `--color-deshabilitado`, texto apagado, sin sombra,
  `cursor: not-allowed`.

## 7. Campos de formulario

- Label visible encima del campo.
- Input con fondo blanco/papel claro, borde oscuro, texto ink.
- Placeholder en gris, sin sustituir al label.
- Icono opcional a la izquierda; botón ojo a la derecha en contraseña.
- Texto de ayuda debajo del campo en `--texto-xs`.

**Estados**:
- **Normal**: borde `--color-borde`.
- **Focus**: borde rojo + anillo suave `box-shadow: 0 0 0 4px rgba(200,16,46,.15)`.
- **Válido**: puede mantener borde normal; mensaje de éxito opcional.
- **Error**: borde `--color-error`, fondo `--color-error-fondo`, mensaje visible.
- **Disabled**: fondo gris claro, texto/borde deshabilitado.

## 8. Mensajes de validación

- Se muestran junto al campo correspondiente (`aria-describedby`).
- Error: icono + texto claro, color `--color-error`.
- Éxito/general: color `--color-exito`.
- No se oculta información solo por color; incluir texto.

## 9. Iconografía y elementos gráficos

- **Iconos**: Font Awesome 6 (CDN).
- Uso: usuario, correo, candado, ojo, calendario, dirección, aviso, redes.
- **Imágenes**: fotografías de *The Chosen* desde `assets/img/`. Toda imagen
  decorativa con `alt=""` si procede; informativa con `alt` descriptivo.
- **Gráfico**: overlay oscuro + halftone sutil para mantener estilo manga.

## 10. Responsive / adaptación

| Breakpoint | Comportamiento |
|---|---|
| `> 900px` | Tarjeta centrada, campos en dos columnas donde tenga sentido |
| `<= 900px` | Campos en una columna, padding reducido |
| `<= 600px` | Header compacto, tarjeta casi a ancho completo, botones 100% |

Criterios: targets táctiles >= 44px, sin scroll horizontal, tipografía legible,
formulario usable con teclado y lector de pantalla.

## 11. Accesibilidad

- HTML semántico: `header`, `nav`, `main`, `form`, `footer`.
- `label` asociado a cada input mediante `for/id`.
- Mensajes de error con `aria-live="polite"` o región visible.
- Foco visible siempre presente.
- Respeto a `prefers-reduced-motion`.

## 12. Coherencia con la tarea anterior

Se reutilizan: paleta ink/papel/rojo, tipografías Cinzel/Roboto, bordes gruesos,
sombras tipo cómic, botones rojos, header/footer oscuros, iconos Font Awesome y
el lenguaje visual de *The Chosen*. Se añade icono de acceso de usuario en la
esquina superior derecha del header.
