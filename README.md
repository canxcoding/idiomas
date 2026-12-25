# canx.idiomas

Francés hasta B1 e inglés hasta C1, en ratos de 5 a 30 minutos. Cada frase que aprendes enciende una luz en el mapa.

**Abrir:** https://canxcoding.github.io/idiomas/

## Cómo está hecho

HTML, CSS y JavaScript, sin frameworks ni compilación.

| Carpeta | Qué hay |
|---|---|
| `contenido/` | Las frases, lecciones, sonidos, escenas, vídeos, retos y controles. Aquí se añade o se corrige. |
| `js/datos.js` | Lo que la app recuerda de ti y cómo lo guarda. |
| `js/repaso.js` | Cuándo vuelve cada frase y qué llevas flojo. |
| `js/guia.js` | Qué te propone hoy, según el rato, el sitio y lo que te cuesta. |
| `js/sesion.js` | Pone un paso detrás de otro y guarda después de cada uno. |
| `js/mapa.js` | El mapa: un `canvas` con una luz por frase. |
| `js/sincro.js` | Mismo progreso en móvil y ordenador, con un gist secreto. |
| `audio/` | Las voces, en un archivo por frase. |
| `sw.js` | Hace que abra sin conexión. |

## Probarla en tu ordenador

```
python -m http.server 5179
```

Y abre http://localhost:5179. Ese progreso es aparte del de la web publicada.

## Privacidad

El progreso y las grabaciones se quedan en tu dispositivo. Salen solo si tú quieres: a un gist de tu cuenta, o a Claude cuando copias un texto. El reconocimiento de voz lo hace el navegador (Chrome manda ese audio a Google).

## De otros

Voces hechas con [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) (Apache 2.0). Letra [Inter Tight](https://github.com/rsms/inter) (OFL). Contornos de los países de [Natural Earth](https://www.naturalearthdata.com/). Los vídeos son de sus canales y se ven desde YouTube.
