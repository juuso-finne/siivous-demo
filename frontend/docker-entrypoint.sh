#!/bin/sh
set -e

cat > /usr/share/nginx/html/config.js <<EOF
window.RUNTIME_CONFIG = {
    VITE_BACKEND_URL: "${VITE_BACKEND_URL}",
    VITE_BACKEND_PORT: "${VITE_BACKEND_PORT}"

};
EOF

exec "$@"