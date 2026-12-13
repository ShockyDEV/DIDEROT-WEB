#!/usr/bin/env sh
# Publica la web compilando la imagen EN ESTE EQUIPO y enviándola a la VM.
#
#   sh deploy/desplegar-desde-local.sh              # solo la web
#   sh deploy/desplegar-desde-local.sh --migrate    # y además esquema + semilla
#
# La VM no compila nada: el `next build` es lo que más memoria pide y así no
# compite con la web que está en marcha. Hace falta aquí Docker y acceso por
# SSH a la VM (alias «diderot.usal.es» de ~/.ssh/config; otro, con VM=…).
#
# La imagen sale de los archivos de esta carpeta, así que primero commit y
# push: el script se niega a publicar si queda algo sin confirmar, para que lo
# publicado sea exactamente lo que hay en el repositorio.
#
# Marcha atrás (la imagen anterior se conserva como diderot-web:anterior):
#   ssh diderot.usal.es 'docker tag diderot-web:anterior diderot-web:latest \
#     && cd /opt/diderot-web && docker compose -f docker-compose.prod.yml up -d app'
set -eu

VM="${VM:-diderot.usal.es}"
DIR=/opt/diderot-web
COMPOSE="docker compose -f docker-compose.prod.yml"
MIGRATE=0
[ "${1:-}" = "--migrate" ] && MIGRATE=1

cd "$(dirname "$0")/.."

if [ -n "$(git status --porcelain)" ]; then
  echo "Hay cambios sin confirmar: haz commit (o descártalos) antes de publicar." >&2
  exit 1
fi

echo "1/5 Compilando la imagen de la web ($(git log --oneline -1))"
docker build --target runner -t diderot-web:latest .
IMAGENES="diderot-web:latest"
if [ "$MIGRATE" = 1 ]; then
  echo "    y la de herramientas (esquema y semilla)"
  docker build --target builder -t diderot-web-tools:latest .
  IMAGENES="$IMAGENES diderot-web-tools:latest"
fi

echo "2/5 Copia de seguridad y código al día en la VM"
ssh "$VM" "cd $DIR && sh deploy/backup-prod.sh </dev/null && git pull --ff-only"

echo "3/5 Enviando la imagen (la que había queda como diderot-web:anterior)"
ssh "$VM" "docker tag diderot-web:latest diderot-web:anterior 2>/dev/null || true"
# shellcheck disable=SC2086  # son varios nombres de imagen, separados a propósito
docker save $IMAGENES | gzip | ssh "$VM" "gunzip | docker load"

if [ "$MIGRATE" = 1 ]; then
  echo "4/5 Esquema y semilla"
  ssh "$VM" "cd $DIR && $COMPOSE --profile tools run --rm -T migrate </dev/null"
else
  echo "4/5 Sin esquema ni semilla (si han cambiado, repite con --migrate)"
fi

echo "5/5 Arrancando la web nueva"
ssh "$VM" "cd $DIR && $COMPOSE up -d app </dev/null && docker image prune -f >/dev/null"
ssh "$VM" 'for i in $(seq 1 40); do s=$(docker inspect -f "{{.State.Health.Status}}" diderot-web-app); [ "$s" = healthy ] && break; sleep 3; done; echo "Estado de la web: $s"; [ "$s" = healthy ]'
