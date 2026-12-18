# Punto 3 – Reporte de UX: farmatodo.com

## Entorno

| Campo | Detalle |
|---|---|
| Sitio | https://www.farmatodo.com/ → redirige a https://farmatodo.com.ar/ (Argentina) |
| Fecha | 18/12/2026 |
| Vista | Web (desktop) |
| Navegador | Google Chrome en Windows 10, ventana de ~1900 px de ancho |
| Usuario | Sin iniciar sesión, carrito vacío |

## Resumen

| ID | Problema | Vista | Pantalla | Heurística de Nielsen | Impacto |
|---|---|---|---|---|---|
| UX-01 | El formulario de inicio de sesión aparece en medio de la home, entre las promociones | Web (desktop) | Home | #4 Consistencia y estándares · #8 Diseño estético y minimalista | Medio |
| UX-02 | Al abrir "Ver categorías" también se despliega la lista de países y tapa el menú | Web (desktop) | Header / navegación por categorías | #8 Diseño estético y minimalista · #3 Control y libertad del usuario | Alto |
| UX-03 | El carrusel "Más vendidos cuidado personal" no ocupa todo el ancho y corta el último producto | Web (desktop) | Home | #4 Consistencia y estándares · #8 Diseño estético y minimalista | Medio |

---

### UX-01 – El formulario de inicio de sesión aparece en medio de la home, entre las promociones

| Campo | Detalle |
|---|---|
| Vista | Web (desktop) |
| Pantalla | Home |
| Heurística de Nielsen | #4 Consistencia y estándares · #8 Diseño estético y minimalista |
| Impacto | Medio: confunde al usuario y le quita espacio a las promociones |

**Cómo replicarlo:**
1. Ingresar a https://www.farmatodo.com/ sin haber iniciado sesión.
2. Hacer scroll hacia abajo, pasando el primer bloque de ofertas.
3. A la derecha del banner principal aparece el bloque "Inicia sesión", con el campo de número de celular y el botón "Iniciar Sesión".

**Qué está mal:**
- El formulario de inicio de sesión está mezclado con el contenido comercial, entre productos en oferta y banners. Por convención, el acceso a la cuenta está en el header, y el sitio ya tiene ahí la opción "Ingresar". Hay dos puntos de entrada para la misma acción, en lugares distintos.
- Visualmente compite con el banner y con las categorías: el usuario que está mirando productos no espera un formulario en ese lugar.
- El tono del texto es inconsistente: el bloque usa tuteo ("Ingresa tu número", "¿No tienes cuenta? Regístrate aquí", "O continúa"), mientras que el resto del sitio usa voseo ("Buscá aquí tu producto", "¡Aprovechá!").

**Por qué importa:** rompe el recorrido de compra y ocupa un lugar destacado de la home que podría mostrar productos u ofertas. Además, el usuario puede pensar que necesita iniciar sesión para seguir navegando.

**Sugerencia:** dejar el inicio de sesión solo en el header ("Ingresar") o en un modal que se abra desde ahí. Si se quiere incentivar el registro, usar un banner claramente promocional (por ejemplo, "20 % en tu primera compra: registrate") que lleve al login. Unificar el tono de todos los textos en voseo.

**Evidencia:**

![UX-01](evidencias/UX-01.webp)

---

### UX-02 – Al abrir "Ver categorías" también se despliega la lista de países y tapa el menú

| Campo | Detalle |
|---|---|
| Vista | Web (desktop) |
| Pantalla | Header / navegación por categorías |
| Heurística de Nielsen | #8 Diseño estético y minimalista · #3 Control y libertad del usuario |
| Impacto | Alto: afecta la navegación principal del sitio |

**Cómo replicarlo:**
1. Ingresar a https://www.farmatodo.com/
2. En el header, hacer clic en "Ver categorías".

**Qué está mal:**
- Junto con el menú de categorías se abre también el selector de países (Venezuela / Colombia), que el usuario no pidió.
- La lista de países queda superpuesta sobre el menú y tapa las primeras categorías: "Salud" se ve como "…ud" y "Bienestar y nutrición deportiva" como "…estar y nutrición deportiva".
- Hay dos menús desplegables abiertos al mismo tiempo, y no queda claro cuál cerrar ni cómo volver al estado anterior.

**Por qué importa:** "Ver categorías" es la puerta de entrada principal al catálogo, y "Salud" es la categoría más importante de una farmacia. Además, ofrecer cambiar de país en ese momento puede hacer que el usuario termine, sin querer, en el sitio de otro país.

**Sugerencia:** que cada menú se abra solo con su propio disparador: el de países con la bandera y el de categorías con "Ver categorías". Al abrir uno, cerrar el otro automáticamente.

**Evidencia:**

![UX-02](evidencias/UX-02.webp)

---

### UX-03 – El carrusel "Más vendidos cuidado personal" no ocupa todo el ancho y corta el último producto

| Campo | Detalle |
|---|---|
| Vista | Web (desktop) |
| Pantalla | Home |
| Heurística de Nielsen | #4 Consistencia y estándares · #8 Diseño estético y minimalista |
| Impacto | Medio: se ven peor los productos más vendidos y se dificulta la lectura |

**Cómo replicarlo:**
1. Ingresar a https://www.farmatodo.com/
2. Hacer scroll hasta la sección "Más vendidos cuidado personal".

**Qué está mal:**
- El carrusel no ocupa todo el ancho disponible: queda encajonado al lado del banner "¡Todo para tu cuidado diario!", mientras que los banners de abajo sí usan el ancho completo del contenido.
- El último producto queda cortado: el nombre se ve como "Limpiador de Prótesis Corega Ta…", sin puntos suspensivos ni otra forma de leer el nombre completo.
- La flecha para avanzar el carrusel queda encima de la imagen del último producto.
- Los botones "+" (agregar al carrito) no quedan alineados con su producto, así que no es evidente a cuál corresponde cada uno.

**Por qué importa:** es una sección de productos más vendidos, pensada para convertir. Un producto cortado, o un botón que no se sabe a qué producto agrega, genera dudas y puede llevar a agregar al carrito el producto equivocado.

**Sugerencia:** que el carrusel use el ancho completo del contenido (o mostrar una cantidad entera de productos visibles), cortar los nombres largos con "…" y mostrarlos completos al pasar el mouse, ubicar las flechas fuera de las tarjetas y poner el botón "+" dentro de la tarjeta de cada producto.

**Evidencia:**

![UX-03](evidencias/UX-03.webp)

---

## Conclusión

Por impacto en la compra, el orden de prioridad sería:

1. **UX-02:** bloquea la navegación por categorías, el camino principal para encontrar productos, y puede llevar al usuario al sitio de otro país.
2. **UX-03:** afecta una sección pensada para vender y puede provocar que se agregue al carrito un producto equivocado.
3. **UX-01:** no impide comprar, pero distrae, duplica el acceso a la cuenta y hace que el sitio se vea menos prolijo.
