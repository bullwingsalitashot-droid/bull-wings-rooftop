# 📲 WHATSAPP — CARTA Y RESERVAS

## Mensaje de bienvenida automático

En la app de **WhatsApp Business** → Configuración → Herramientas para la empresa → **Mensaje de bienvenida**, pega:

```
¡Hola! 🌇 Bienvenido a Bull Wings Rooftop.
Rooftop norteamericano · música chill.
📍 Carrera 58 # 22-24 · Edificio Gastronómico La Mística · Piso 4 · Cabañas

Esta es nuestra carta:
Carta: https://tinyurl.com/bullwingsrooftopcartasyreserva
Pedidos: https://bullwingsalitashot-droid.github.io/bull-wings-rooftop/pedido.html

Para reservar, responde con:
1) Nombre
2) Hora
3) Número de personas

Reservas: 316 600 0414
Nuestros asesores comerciales están atentos para ayudarte.
¡Te esperamos en el rooftop!
```

## Respuesta rápida "carta"

En **Respuestas rápidas** crea una con el atajo `/carta`:

```
¡Hola! 🌇 Esta es la carta de Bull Wings Rooftop:
Carta: https://tinyurl.com/bullwingsrooftopcartasyreserva
Pedidos: https://bullwingsalitashot-droid.github.io/bull-wings-rooftop/pedido.html

📍 Edificio Gastronómico La Mística · Piso 4 · Cabañas

¿Quieres reservar? Envíame nombre, hora y número de personas y te ayudo.
```

Cuando alguien escriba **“carta”**, tú escribes `/carta` y sale el mensaje con el link.

Para pedidos: comparte el link de **pedido.html**. Se puede pedir para **comer en mesa o recoger**; no manejamos domicilio.

## Link único para WhatsApp e Instagram

El **mismo link corto** debe usarse para compartir la carta por WhatsApp y para la bio de Instagram:

**https://tinyurl.com/bullwingsrooftopcartasyreserva**

## Redes del rooftop

- **Perfil Instagram:** @bull_wings_rooftop
- **Link de Instagram bio:** https://tinyurl.com/bullwingsrooftopcartasyreserva
- **Facebook:** https://www.facebook.com/BullWingsHot
- **TikTok:** https://www.tiktok.com/@bullwingsrooftop
- **Reservas / WhatsApp:** 316 600 0414

## Si quieres automatización real

La app gratis de WhatsApp Business **no** detecta palabras clave ni envía PDFs sola. Para eso se necesita la **API oficial de WhatsApp Cloud** (Meta) o una plataforma como ManyChat/WATI.

Con la API se puede:

- Detectar “carta” automáticamente.
- Enviar el link o el PDF.
- Preguntar nombre → hora → personas.
- Guardar la reserva en Google Sheets y avisarte.

Eso requiere cuenta de Meta Business, número de WhatsApp, un servidor con HTTPS y crear la app en Meta. Se puede montar después; el EPK ya queda listo para ese flujo.

## Recomendación

1. Publica el EPK en GitHub Pages.
2. Copia la URL final.
3. Pega la URL en el mensaje de bienvenida y en la respuesta rápida `/carta`.
4. Prueba desde otro celular: escribe “carta” y mira que el link abra la carta.
5. Si quieres, después montamos la API para que sea 100% automático.
