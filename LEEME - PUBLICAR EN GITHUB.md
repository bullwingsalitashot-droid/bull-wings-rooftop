# 🐂 BULL WINGS ROOFTOP — EPK / CARTA DIGITAL

**URL publicada hoy:** https://bullwingsalitashot-droid.github.io/bull-wings-rooftop/

**URL deseada (después de cambiar el usuario de GitHub a `bullwingsrooftop-droid`):**
https://bullwingsrooftop-droid.github.io/bull-wings-rooftop/

**Link corto que ya funciona (TinyURL permite máximo 30 caracteres):**
https://tinyurl.com/bullwingsrooftopcartasyreserva


Este es el sitio que ven los clientes: un **rooftop norteamericano** en Cabañas, con la carta completa, música chill, reservas por WhatsApp, ubicación y contacto.

## Qué incluye

- **Portada** con el logo y la foto de Bull Wings.
- **Carta completa**: 25 páginas del PDF, organizadas en las mismas secciones de la carta: Entradas, Ribs St. Louis, American Wings, Pechugas Americanas, Master Burger, Para Compartir, Papas Belgas, Bebidas, CÓCTELES 2X1 y Licores.
- **En móvil**: cada página usa todo el ancho de la pantalla y deslizas de a una; toca **Ampliar** para verla más grande. En escritorio también se ve en una sola columna centrada, sin cuadrícula de 3.
- **Visor con zoom** para ver cada página en grande.
- **Formulario de reserva**: nombre, fecha, hora, número de personas y tipo de celebración. Al enviar, abre WhatsApp con la reserva lista.
- **Solo WhatsApp**, sin botón de llamada.
- **Redes sociales**: Instagram, Facebook, TikTok y WhatsApp en el header, hero, reservas y footer.
- **Atención comercial**: aviso de asesores atentos y respuesta por WhatsApp en la sección de reservas.
- **Promo de cócteles**: barra superior fija “2x1 en cócteles”; tarjeta principal **CÓCTELES 2X1** con los 14 nombres y botón, y tarjetas compactas **CÓCTELES 2X1** con un vaso de Margarita pasando de lado a lado y botón **Ver cócteles**, después de cada sección. Sección **CÓCTELES 2X1** incluida; los botones llevan a la carta, no a WhatsApp.
- **Trabaja con nosotros**: sección con botón de WhatsApp para enviar la hoja de vida.
- **Ubicación** en el **Edificio Gastronómico La Mística**, Carrera 58 # 22-24, piso 4, Cabañas, con botón a Google Maps.
- **Botón de descarga** de la carta en PDF.
- **Vista móvil** con barra inferior fija: “Ver carta” y “Reservar”.
- Diseño responsive para celular, tablet y computador.

## Cómo subirlo a GitHub Pages

1. Entra a [github.com](https://github.com) con tu cuenta.
2. Crea un repositorio nuevo:
   - Nombre: `bull-wings-rooftop`
   - Público.
   - No agregues README ni .gitignore.
3. En el repositorio, haz clic en **Add file → Upload files**.
4. Arrastra **el contenido** de la carpeta `BULL WINGS ROOFTOP EPK`:
   - `index.html`
   - la carpeta `assets/` completa
   - `carta.pdf`
   - los archivos `.md` (opcional)
5. Espera a que suban todos los archivos y haz clic en **Commit changes**.
6. Ve a **Settings → Pages**.
   - Source: **Deploy from a branch**
   - Branch: **main**
   - Folder: **/ (root)**
   - Save.
7. Espera 1–2 minutos. La URL queda así:
   `https://bullwingsalitashot-droid.github.io/bull-wings-rooftop/`
8. Abre esa URL en el celular y pruébala.

> Si cambias el usuario a `bullwingsrooftop-droid`, la URL queda exactamente así:
> `https://bullwingsrooftop-droid.github.io/bull-wings-rooftop/`
>
> El cambio se hace en GitHub: **Settings → Account → Change username**. No se puede hacer por API ni por código.

## Página de pedidos

- **Pedidos:** `https://bullwingsalitashot-droid.github.io/bull-wings-rooftop/pedido.html`
- **65 productos** en 10 categorías, con foto, salsa especial y aderezo.
- **Solo comer en mesa o recoger.** No se maneja domicilio.
- **Pago:** Nequi 300 491 9091 (sin QR) o efectivo en mesa. El cliente envía el comprobante por WhatsApp.
- El botón flotante **“Haz tu pedido aquí”** del index lleva a esta página.

## Cómo actualizar la carta

- Si cambias una página del PDF, reemplaza la imagen correspondiente en `assets/page-XX.jpg`.
- Si cambias el PDF completo, reemplaza `carta.pdf`.
- Si cambias textos, edita `index.html` directamente en GitHub (lápiz) y haz commit.

## Importante: números de contacto

En `index.html`, arriba del todo, está:

```js
const CONFIG = {
  whatsapp: "573166000414",
  phone: "+573166000414",
  instagram: "https://tinyurl.com/bullwingsrooftopcartasyreserva"
};
```

- **WhatsApp / Teléfono:** 316 600 0414
- **Link de Instagram bio / WhatsApp:** https://tinyurl.com/bullwingsrooftopcartasyreserva
- **Facebook:** https://www.facebook.com/BullWingsHot

Verifica que sean los números correctos de Bull Wings Rooftop (Cabañas). Si no, cámbialos ahí y haz commit.

## Estructura

```
BULL WINGS ROOFTOP EPK/
├── index.html
├── carta.pdf
├── assets/
│   ├── page-01.jpg ... page-26.jpg
│   ├── logo-wide.png
│   ├── logo-icon.png
│   └── favicon.png
├── LEEME - PUBLICAR EN GITHUB.md
└── LEEME - WHATSAPP.md
```
