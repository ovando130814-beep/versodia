# Verso Diario

Un sitio de poesía con un poema nuevo cada día. Colorido, amigable y profesional, con panel de administración para subir poemas sin tocar código.

## Stack

| Pieza | Función |
| --- | --- |
| [Astro 5](https://astro.build) | Generación estática ultrarrápida |
| Markdown + Content Collections | Cada poema es un archivo `.md` |
| [Decap CMS](https://decapcms.org) | Panel en `/admin` para subir poemas desde el navegador |
| Netlify / Vercel | Publicación automática y despliegues programados |
| GitHub Actions | Reconstrucción diaria para publicar poemas con fecha futura |

## Empezar en local

```bash
npm install
npm run dev        # http://localhost:4321
```

Para probar el panel de administración en local:

```bash
# Terminal 1
npm run dev

# Terminal 2 (necesita que la carpeta sea un repositorio git con al menos un commit)
npm run cms        # proxy en http://localhost:8081
```

Luego abre `http://localhost:4321/admin/`.

## Añadir un poema

### Opción A: panel de administración

1. Entra a `/admin/`.
2. Pulsa **Poemas → New Poema**.
3. Rellena título, fecha, extracto, etiquetas y el texto.
4. Pulsa **Publish**.

### Opción B: a mano

Crea un archivo en `src/content/poems/mi-poema.md`:

```md
---
title: Mi poema
date: 2026-12-23
excerpt: Una frase que resuma el poema.
tags:
  - amor
  - ciudad
---

Primer verso
segundo verso

Otra estrofa
con más versos
```

Las líneas dentro de una estrofa se respetan tal cual; separa estrofas con una línea en blanco.

## Publicación diaria automática

Los poemas con fecha futura **no se muestran** hasta que llega su día. Para que aparezcan solos:

1. En Netlify (o Vercel) crea un **deploy hook**.
2. En GitHub, añade el secreto `DEPLOY_HOOK` con esa URL.
3. El workflow `.github/workflows/publicacion-diaria.yml` reconstruye el sitio todos los días a las 06:00 UTC.

## Desplegar en Netlify

1. Sube el proyecto a GitHub y crea el sitio en Netlify conectado al repositorio.
2. Netlify usará `netlify.toml` (build `npm run build`, carpeta `dist`).
3. Activa **Identity** y pon el registro como *invite-only*.
4. Activa **Git Gateway**.
5. Invítate a ti mismo con tu email y acepta la invitación.
6. Entra a `https://tu-sitio.netlify.app/admin/` y publica tu primer poema.

> Importante: cambia `site` en `astro.config.mjs` y `Sitemap` en `public/robots.txt` por tu dominio real.

## Personalización

Todo lo editable vive en `src/data/settings.json` (también accesible desde el panel: **Personalización → Ajustes del sitio**):

| Ajuste | Efecto |
| --- | --- |
| `site_name`, `author` | Nombre del sitio y autoría (cabecera, pie, títulos, RSS) |
| `tagline`, `tagline_accent`, `intro` | Textos de la portada |
| `description`, `email` | SEO/redes y contacto |
| `colors` | Acento, coral, ámbar y verde azulado (cualquier color hex) |
| `reading` | Tipografía, tamaño y altura de línea de los poemas |
| `archive_view` | Vista por defecto del archivo (cuadrícula o lista) |

Además, los lectores pueden ajustar el tamaño de letra y la tipografía en cada poema (A− / A+ / Serif / Sans) y cambiar la vista del archivo; sus preferencias se recuerdan en el navegador.

## Administración

- Panel de poemas: https://versodia.netlify.app/admin/
- Cuenta (cambiar contraseña / cerrar sesión): https://versodia.netlify.app/cuenta/
- Usuarios e invitaciones: https://app.netlify.com/projects/versodia/identity
- Sitio en Netlify: https://app.netlify.com/projects/versodia
- Repositorio: https://github.com/ovando130814-beep/versodia

## Estructura

```
verso-diario/
├─ public/
│  ├─ admin/            # Panel Decap CMS
│  ├─ images/uploads/   # Imágenes subidas desde el panel
│  └─ favicon.svg
├─ src/
│  ├─ components/       # Header, Footer, PoemCard, ThemeToggle
│  ├─ content/poems/    # Los poemas en Markdown
│  ├─ data/settings.json # Personalización (colores, autor, textos, lectura)
│  ├─ layouts/          # BaseLayout
│  ├─ lib/poems.ts      # Consultas y utilidades
│  ├─ pages/            # Portada, archivo, detalle, etiquetas, RSS, 404
│  ├─ styles/global.css # Diseño completo
│  └─ content.config.ts # Esquema de los poemas
├─ .github/workflows/   # Reconstrucción diaria
├─ astro.config.mjs
├─ netlify.toml
└─ package.json
```

## Próximos pasos ideales

- Buscador con [Pagefind](https://pagefind.app/).
- Suscripción por email a la newsletter.
- Imágenes de portada por poema (ya soportado en el esquema).
- Comentarios o "me gusta" si algún día quieres comunidad.
