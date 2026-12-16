# Elena y Gerardo — copia local de la invitación

Abre `index.html` directamente o usa Live Server en VS Code. La web conserva el HTML, los estilos originales recuperados y las 15 imágenes originales del archivo de Chrome. La cuenta regresiva (fecha: 14/11/2026) y la galería se ejecutan localmente. Usa `?pases=2` para mostrar dos pases. El formulario se conserva como recuerdo, pero no envía ni guarda respuestas. Los enlaces a Maps, Pinterest, Drive y mesas de regalos solo funcionan si sus respectivos sitios siguen activos.

## Recursos que faltaban en la captura

Chrome no incluyó 13 imágenes usadas como fondos CSS, ni las fuentes web (incluidas Retro Signature y Avelire). La copia usa alternativas locales: fotografías originales de la galería para fondos fotográficos, texturas de papel y tarjetas sencillas generadas para los fondos decorativos, y fuentes del sistema. Los sustitutos están en `assets/fondos/` bajo los nombres esperados por el CSS original. **No son los fondos originales.** La apariencia no es idéntica al 100%. No se detectó un archivo de música en el ZIP.

Si el servidor aún está disponible, ejecuta desde tu terminal `python3 recuperar_recursos.py` para intentar descargar los originales desde tu conexión. Reemplaza los fondos únicamente si recibe archivos válidos y habilita las fuentes descargadas. El listado de URLs está en `recursos.json`; no se usa durante la navegación. Si el servidor ha desaparecido, solicita esos archivos al proveedor. El ZIP funciona sin ejecutar este script.

## Carpetas
- `index.html`: estructura original recuperada y depurada.
- `css/`: CSS original y ajustes locales.
- `js/`: galería Swiper local y lógica propia.
- `assets/imagenes/`: imágenes originales guardadas por Chrome.
- `assets/fondos/`: sustitutos de los fondos que faltaban.
- `assets/fuentes/`: destino opcional para las fuentes originales.

No se utilizan WordPress, solicitudes al dominio original, CDN, analítica ni envío de formularios. Los enlaces externos son navegaciones voluntarias, no recursos necesarios para mostrar la invitación.
# invite
