# Landing Astro - Branding, SEO y Seguridad

Proyecto de landing comercial para servicios de desarrollo y soluciones de software con enfoque en SEO tecnico y seguridad OWASP.

## Requisitos

- Node.js 22+
- npm 10+

## Configuracion de branding y contacto (Punto 1)

1. Copia `.env.example` a `.env`.
2. Reemplaza todos los valores con datos finales de tu marca.
3. Variables clave:
   - `PUBLIC_BRAND_NAME`
   - `PUBLIC_LEGAL_NAME`
   - `PUBLIC_SITE_URL`
   - `PUBLIC_CONTACT_EMAIL`
   - `PUBLIC_CONTACT_PHONE`
   - `PUBLIC_LOCATION`
   - `PUBLIC_TAGLINE`
   - `SITE_URL`
4. Verifica que `SITE_URL` y `PUBLIC_SITE_URL` coincidan con tu dominio oficial.

## Separacion de responsabilidades (app vs servidor)

- Codigo de app (`src/`): branding, contenido, SEO semantico, rutas y UI.
- Servidor/CDN oficial (`vercel.json`): security headers reales (CSP, HSTS, etc.).

Regla de oro: los headers de seguridad van en servidor/CDN. Evita duplicarlos en HTML para no crear configuraciones contradictorias.

## Desarrollo local

```bash
npm install
npm run dev
```

## Build de produccion

```bash
npm run build
npm run preview
```

## Despliegue y hardening en servidor/CDN (Punto 3)

Proveedor oficial de produccion: Vercel.

Este repo usa `vercel.json` como unica fuente oficial de headers de seguridad en edge/CDN:

- `Content-Security-Policy`
- `Strict-Transport-Security`
- `X-Content-Type-Options`
- `X-Frame-Options`
- `Referrer-Policy`
- `Permissions-Policy`

### Pasos recomendados de despliegue

1. Despliega en Vercel con dominio propio.
2. Fuerza HTTPS y redireccion de `http` a `https`.
3. Configura variable de repositorio `SITE_URL` en GitHub Actions con la URL productiva.
4. Ejecuta el workflow `Quality and Security`.

## Auditoria automatica

### Headers de seguridad en produccion

```bash
SITE_URL=https://tu-dominio.com npm run audit:headers
```

### Lighthouse en produccion

```bash
SITE_URL=https://tu-dominio.com npm run audit:lighthouse
```

## SonarQube (seguridad de codigo)

Incluye `sonar-project.properties` y workflow CI.

### Configuracion requerida

1. En GitHub Secrets agrega:
   - `SONAR_TOKEN`
   - `SONAR_HOST_URL` (ejemplo: `https://sonarcloud.io` o tu instancia SonarQube)
2. Ejecuta el workflow `Quality and Security` en `main` o manualmente.

### Que valida SonarQube

- Code smells
- Bugs
- Vulnerabilities
- Security hotspots
- Mantenibilidad

## Otras practicas aplicadas (ademas de OWASP)

- DevSecOps con quality gates en CI
  - Evidencia: `.github/workflows/quality-security.yml`
- Supply chain security (dependencias)
  - Evidencia: `npm run audit:deps` y `.github/dependabot.yml`
- Accesibilidad orientada a WCAG
  - Evidencia: foco visible para teclado y `prefers-reduced-motion`
- SEO tecnico auditable
  - Evidencia: Lighthouse CI + validacion de headers en produccion

## Scripts disponibles

- `npm run dev`
- `npm run build`
- `npm run preview`
- `npm run format`
- `npm run format:check`
- `npm run audit:headers`
- `npm run audit:lighthouse`
- `npm run audit:deps`

## Revision final "con lupa" (master developer)

Checklist recomendada antes de merge a `main`:

1. `npm run format:check`
2. `npm run build`
3. `npm run audit:deps`
4. Workflow CI `Quality and Security` en verde

Estado actual del proyecto:

- Build: OK
- Vulnerabilidades high/critical en dependencias: 0
- Formato global: gestionado con Prettier + plugin Astro

## Higiene del repositorio

El archivo `.gitignore` ya contempla artefactos comunes para no subir "basura" al repo:

- salida de build (`dist/`, `.astro/`)
- dependencias (`node_modules/`)
- logs (`*.log`, `npm/yarn/pnpm-debug`)
- variables de entorno (`.env*`, excepto `.env.example`)
- caches locales (`coverage/`, `.cache/`)
- metadata local (`.vercel/`, `.idea/`, `.DS_Store`, `Thumbs.db`)
