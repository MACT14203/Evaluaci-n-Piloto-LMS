# Evaluación Piloto LMS — versión 1.3

Aplicación web responsiva para registrar el tiempo dedicado a un curso en TalentLMS y, después de finalizarlo, recopilar la evaluación de la experiencia del participante.

## Flujo correcto

1. El participante abre **Cronómetro del curso**.
2. Selecciona **Comenzar curso** justo antes de entrar al curso en TalentLMS.
3. Mantiene esta aplicación abierta en otra pestaña del mismo navegador y equipo.
4. Selecciona **Registrar pausa** solamente para baño, merienda, llamadas personales, otras tareas o interrupciones ajenas al curso.
5. Selecciona **Reanudar curso** al regresar.
6. Al terminar el curso completo, selecciona **Curso finalizado**.
7. La aplicación cierra y guarda automáticamente:
   - hora de inicio del curso;
   - hora de finalización;
   - tiempo activo;
   - tiempo total en pausa;
   - cantidad de pausas o interrupciones;
   - hora de inicio, hora final y duración de cada pausa.
8. Después se habilita **Comenzar evaluación**. Los datos anteriores aparecen completados y bloqueados en las preguntas 16 a 20. El participante llena manualmente los demás renglones.

El cronómetro **no mide el tiempo que tarda la persona contestando la evaluación**.

## Conservación de datos

La aplicación utiliza:

- guardado automático del borrador;
- dos copias en `localStorage`;
- respaldo adicional en IndexedDB;
- guardado al cambiar de sección, ocultar la pestaña o cerrar la página;
- descarga automática de un JSON al enviar la evaluación;
- almacenamiento local de todas las respuestas enviadas;
- integración opcional con Google Sheets.

Los datos locales pueden perderse si el usuario borra el almacenamiento del navegador, utiliza navegación privada, pierde el equipo o elimina los registros. Para una conservación centralizada, configura Google Sheets con `google-apps-script.gs`.

## Reportes

El panel administrativo permite:

- ver el promedio general de las contestaciones;
- ver promedios por sección;
- ver el promedio de cada pregunta de escala y cuántas personas la contestaron;
- ver tiempo activo, tiempo en pausa y cantidad de pausas promedio;
- descargar reporte general en PDF;
- descargar promedios en PDF y CSV;
- ver cada respuesta individual;
- descargar cada reporte individual en PDF, CSV y JSON;
- importar varios JSON y combinarlos sin duplicar IDs.

El reporte individual incluye el detalle de cada pausa registrada durante el curso.

## PIN administrativo

```text
1234
```

## Publicación en GitHub Pages

1. Descomprime el ZIP.
2. Crea o abre el repositorio de GitHub.
3. Sube **todos los archivos que están dentro de la carpeta** a la raíz del repositorio.
4. Verifica que `index.html` aparezca directamente en la página principal del repositorio.
5. Entra a **Settings > Pages**.
6. En **Build and deployment**, selecciona **Deploy from a branch**.
7. Selecciona la rama `main` y la carpeta `/ (root)`.
8. Guarda y abre el enlace generado.

Si reemplazas una versión anterior, sube todos los archivos actualizados. Luego abre la página y recárgala para que el navegador reciba la nueva versión del PWA.

## Google Sheets opcional

1. Crea una hoja de cálculo.
2. Abre **Extensiones > Apps Script**.
3. Copia `google-apps-script.gs`.
4. Implementa el proyecto como aplicación web.
5. Permite acceso a cualquier persona con el enlace.
6. Copia la URL terminada en `/exec`.
7. Pégala en `config.js`:

```js
DATA_ENDPOINT: "AQUÍ VA LA URL /exec"
```

## Archivos principales

- `index.html`: estructura de la aplicación.
- `styles.css`: diseño responsivo.
- `app.js`: cronómetro, formulario, guardado y reportes.
- `data.js`: las 150 preguntas organizadas en 12 secciones.
- `config.js`: PIN y conexión central.
- `google-apps-script.gs`: integración opcional con Google Sheets.
- `vendor/`: librerías locales para crear PDF.
- `manifest.webmanifest` y `service-worker.js`: PWA y uso sin conexión.
- `PREVIEW.html`: versión de un solo archivo para revisión.
