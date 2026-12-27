# Tu Marca App · tumarcaapp.com

Vidriera de Tu Marca App (Vite + React + TypeScript). Diseño aprobado: negro profundo (#0B0A14 / #121020), degradé violeta (#7C3AED → #8B5CF6 → #A78BFA) y superficies blanco/gris (#FFFFFF / #F5F6FA).

## Editar contenido

Todo el contenido editable está en `src/data/catalog.ts`: datos de contacto (WhatsApp `59892727113`), apps propias y recomendados.

Para activar un producto de Hotmart, pegá su Hotlink en el campo `hotmartUrl` del ítem. Mientras esté vacío, el botón abre WhatsApp ("Consultar por WhatsApp" / "Solicitar acceso") y no envía tráfico a terceros.

## Desarrollo

```bash
npm install
npm run build   # genera dist/
```

`vite.config.ts` usa `base: './'`, así funciona tanto en `https://workingonlineeo-prog.github.io/tumarcaapp-web/` como en `https://tumarcaapp.com/`.

## Publicación

La rama `gh-pages` contiene el build estático (`dist/`) con `.nojekyll`. El archivo `CNAME` se agregará recién cuando se conecte el dominio en Porkbun.
