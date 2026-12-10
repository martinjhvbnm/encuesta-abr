/* Configuración de la encuesta. Es lo único que hay que editar.
   - endpoint: URL de la aplicación web de Google Apps Script que guarda las respuestas
     en Google Sheets (ver apps_script.gs). Vacío = modo prueba: no se envía nada.
   - Los nombres de los clips (v01…v10) no revelan el algoritmo ni la traza.
     La tabla que relaciona cada clip con su algoritmo está en clave_clips.csv,
     que NO se publica junto con la encuesta. */
window.ENCUESTA = {
  endpoint: "https://script.google.com/macros/s/AKfycby64-iuP16vvagRxYIAqhGAgbS7PZBfOGd3TpGOy-UCqY8aBfNuecLn-7F0eSCfHm3o/exec",
  minSegundos: 60,          // tiempo mínimo de observación antes de poder continuar
  experimentos: [
    { id: "almacenado", titulo: "Parte 1 de 2",
      clips: ["v01", "v02", "v03", "v04", "v05"] },
    { id: "en_vivo", titulo: "Parte 2 de 2",
      clips: ["v06", "v07", "v08", "v09", "v10"] }
  ],
  carpetaVideos: "videos/"
};
