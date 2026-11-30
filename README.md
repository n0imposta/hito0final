# Hito 0 · Carretera Austral — visor en realidad aumentada

Monolito del kilometro cero de la Carretera Austral, Puerto Montt.
Se abre desde el navegador del Meta Quest 3, sin instalar ninguna aplicacion.

## IMPORTANTE: los 12 archivos van en la RAIZ

No los metas en carpetas. El subidor web de GitHub aplana la estructura y las
rutas se rompen. Por eso este paquete no tiene ninguna subcarpeta.

    index.html            la pagina
    model-viewer.min.js   la libreria, servida desde aqui y no desde un CDN,
                          para que funcione despues sin internet
    hito0-92cm.glb        maqueta de mesa
    hito0-231cm.glb       escala 1:4
    hito0-462cm.glb       escala 1:2
    hito0-925cm.glb       tamano real
    sw.js                 guarda todo en el visor para usarlo sin conexion
    manifest.webmanifest  permite instalarla como app
    icon-192.png          iconos
    icon-512.png
    vercel.json           cabeceras
    README.md             esto

## Publicar

1. Sube los 12 archivos a la raiz del repositorio.
2. vercel.com -> Add New -> Project -> importa el repositorio.
3. Application Preset: Other
   Root Directory: ./
   Build Command y Output Directory: vacios
4. Deploy.

## Ver en el Quest 3

1. Abre la URL en el navegador del visor.
2. Elige la escala ANTES de entrar: para una pieza, 1:4.
3. Espera a que diga "Guardado en el visor: funciona sin internet".
4. Toca "Ver en mi espacio". Apunta al suelo lejos de ti y recien ahi
   aprieta el gatillo. Si queda mal, manten el gatillo sobre la figura
   y arrastrala.

La primera carga necesita conexion. Despues funciona en modo avion.
