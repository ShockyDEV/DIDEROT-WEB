# syntax=docker/dockerfile:1
#
# Imagen de producción de la web de DIDEROT (Next.js 14, salida standalone).
#
#   deps     → dependencias (npm ci) con el cliente Prisma generado
#   alfa     → web del Proyecto ALFA (Vue), compilada a public/proyecto-alfa
#   aula     → Aula de música (Vue), compilada a public/recursos/aula-de-musica
#   builder  → compila la app; también sirve para tareas puntuales (esquema
#              de BD y semilla) mediante el servicio «migrate» del compose
#   runner   → imagen final mínima: solo server.js + estáticos, usuario sin
#              privilegios, sin herramientas de compilación
#
# bookworm-slim (glibc) en vez de alpine: sharp y los motores de Prisma
# funcionan sin sorpresas.

ARG NODE_VERSION=20
# Las webs en Vue (Proyecto ALFA y Aula de música) piden Node 22: lo exigen sus
# herramientas de test.
ARG ALFA_NODE_VERSION=22

FROM node:${NODE_VERSION}-bookworm-slim AS base
ENV NEXT_TELEMETRY_DISABLED=1
RUN apt-get update \
  && apt-get install -y --no-install-recommends openssl ca-certificates \
  && rm -rf /var/lib/apt/lists/*
WORKDIR /app

# ── Dependencias ────────────────────────────────────────────────────────────
FROM base AS deps
COPY package.json package-lock.json ./
COPY prisma ./prisma
RUN npm ci --no-audit --no-fund

# ── Proyecto ALFA («Cartografía sonora») ────────────────────────────────────
# Web estática en Vue con sus propias dependencias: se compila aparte y deja
# el resultado en public/proyecto-alfa, que Next sirve como un estático más.
# Solo aporta archivos ya compilados, así que usa su propia versión de Node.
FROM node:${ALFA_NODE_VERSION}-bookworm-slim AS alfa
WORKDIR /app/proyecto-alfa
COPY proyecto-alfa/package.json proyecto-alfa/package-lock.json ./
# El compilador (rolldown) trae su binario como dependencia opcional: si falla
# su descarga, npm no avisa y la capa quedaría en caché incompleta. Por eso se
# comprueba que carga y, si no, se reintenta.
RUN for i in 1 2 3; do \
    npm ci --no-audit --no-fund && node -e "import('rolldown')" && exit 0; \
  done; exit 1
COPY proyecto-alfa/ ./
RUN npm test && npm run build

# ── Aula de música ──────────────────────────────────────────────────────────
# Igual que la anterior. Sus tests revisan también el contenido: ejemplos sin
# faltas de conducción de voces, cifrados que coinciden con lo que suena…
FROM node:${ALFA_NODE_VERSION}-bookworm-slim AS aula
WORKDIR /app/aula-musica
COPY aula-musica/package.json aula-musica/package-lock.json ./
RUN for i in 1 2 3; do \
    npm ci --no-audit --no-fund && node -e "import('rolldown')" && exit 0; \
  done; exit 1
COPY aula-musica/ ./
RUN npm test && npm run build

# ── Compilación (y herramientas de BD) ──────────────────────────────────────
FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY . .
COPY --from=alfa /app/public/proyecto-alfa ./public/proyecto-alfa
COPY --from=aula /app/public/recursos/aula-de-musica ./public/recursos/aula-de-musica
RUN npx prisma generate && npm run build

# ── Imagen final ────────────────────────────────────────────────────────────
FROM base AS runner
ENV NODE_ENV=production \
    PORT=3000 \
    HOSTNAME=0.0.0.0 \
    UPLOADS_DIR=/app/uploads

RUN groupadd --system --gid 1001 nodejs \
  && useradd --system --uid 1001 --gid nodejs --no-create-home nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

# Archivos subidos desde el panel (volumen persistente) y caché de imágenes.
RUN mkdir -p /app/uploads /app/.next/cache \
  && chown -R nextjs:nodejs /app/uploads /app/.next/cache

USER nextjs
EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=40s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:3000/api/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"

CMD ["node", "server.js"]
