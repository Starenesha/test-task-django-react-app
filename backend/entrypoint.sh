#!/bin/sh
set -e

# Wait for db
sleep 3

python manage.py migrate --noinput || true
python manage.py collectstatic --noinput || true

exec "$@"
