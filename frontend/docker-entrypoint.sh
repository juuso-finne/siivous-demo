#!/bin/sh
set -e

echo "=== ENVIRONMENT VARIABLES ==="
echo "URL: ${VITE_BACKEND_URL:-NOT SET}"
echo "PORT: ${VITE_BACKEND_PORT:-NOT SET}"

echo "=== GENERATING CONFIG ==="

cat > /usr/share/nginx/html/config.js <<EOF
window.RUNTIME_CONFIG = {
    VITE_BACKEND_URL: "${VITE_BACKEND_URL}",
    VITE_BACKEND_PORT: "${VITE_BACKEND_PORT}"
};
EOF

echo "=== GENERATED CONFIG ==="
cat /usr/share/nginx/html/config.js

exec "$@"